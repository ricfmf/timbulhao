/**
 * scripts/sync-nautico-players.mjs
 *
 * Extrai e unifica jogadores reais que atuaram pelo Clube Náutico Capibaribe (Wikidata Q73971)
 * consultando as APIs oficiais:
 *  1. Wikipedia PT (MediaWiki API) — Categoria:Futebolistas do Clube Náutico Capibaribe
 *  2. Wikipedia EN (MediaWiki API) — Category:Clube Náutico Capibaribe players
 *  3. Wikidata API (wbgetentities) — Posições (P413), Nacionalidade (P27), Passagem pelo Náutico (P54=Q73971) e Sitelinks
 *
 * Gera `src/data/generatedWikiPlayers.ts` que é mesclado com os ídolos e elencos recentes curados em `src/data/players.ts`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '../src/data/generatedWikiPlayers.ts');

const HEADERS = {
  'User-Agent':
    'TimbulhaoGameDataSync/1.0 (https://github.com/ricfmf/timbulhao; contact: ricardo.00000852316@unicap.br)'
};

const NAUTICO_QID = 'Q73971';
const BRAZIL_QID = 'Q155';

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res.json();
    await sleep(600 * (attempt + 1));
  }
  throw new Error(`Failed fetching ${url}`);
}

async function fetchCategoryMembers(lang, categoryTitle) {
  const members = [];
  let cmcontinue = '';
  while (true) {
    const url =
      `https://${lang}.wikipedia.org/w/api.php?action=query&list=categorymembers` +
      `&cmtitle=${encodeURIComponent(categoryTitle)}&cmnamespace=0&cmlimit=500&format=json` +
      (cmcontinue ? `&cmcontinue=${encodeURIComponent(cmcontinue)}` : '');
    const data = await fetchJson(url);
    if (data.query?.categorymembers) {
      members.push(...data.query.categorymembers.map((m) => m.title));
    }
    if (data.continue?.cmcontinue) {
      cmcontinue = data.continue.cmcontinue;
    } else {
      break;
    }
  }
  return members;
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function fetchWikiPagesSection0(lang, titles) {
  const results = new Map();
  const batches = chunk(titles, 50);
  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    const url =
      `https://${lang}.wikipedia.org/w/api.php?action=query` +
      `&titles=${encodeURIComponent(batch.join('|'))}` +
      `&prop=pageprops|revisions&rvprop=content&rvslots=main&rvsection=0&format=json`;
    const data = await fetchJson(url);
    const pages = Object.values(data.query?.pages || {});
    for (const p of pages) {
      if (p.missing !== undefined) continue;
      const wikitext = p.revisions?.[0]?.slots?.main?.['*'] || '';
      const qid = p.pageprops?.wikibase_item || null;
      results.set(p.title, { title: p.title, qid, wikitext, lang });
    }
  }
  return results;
}

async function fetchWikidataEntities(qids) {
  const entities = new Map();
  const unique = Array.from(new Set(qids.filter(Boolean)));
  const batches = chunk(unique, 50);
  for (const batch of batches) {
    const url =
      `https://www.wikidata.org/w/api.php?action=wbgetentities` +
      `&ids=${batch.join('|')}&props=labels|aliases|claims|sitelinks` +
      `&languages=pt|pt-br|en|es&format=json`;
    const data = await fetchJson(url);
    for (const [id, ent] of Object.entries(data.entities || {})) {
      entities.set(id, ent);
    }
  }
  return entities;
}

function cleanWikiTitle(title) {
  return title
    .replace(/\s*\([^)]*\)\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripWikiMarkup(str) {
  if (!str) return '';
  return str
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^/]*\/>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, '$1')
    .replace(/\{\{[^}]*\}\}/g, '')
    .replace(/'''?/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractInfoboxField(wikitext, fieldNames) {
  for (const field of fieldNames) {
    const regex = new RegExp(`\\|\\s*${field}\\s*=\\s*([^\\n|]+)`, 'i');
    const m = wikitext.match(regex);
    if (m && m[1]) {
      const cleaned = stripWikiMarkup(m[1]);
      if (cleaned) return cleaned;
    }
  }
  return '';
}

function mapPositionsFromText(text) {
  const t = text.toLowerCase();
  const pos = new Set();

  if (/\b(goleiro|guarda-redes|goalkeeper)\b/.test(t)) pos.add('GOL');
  if (
    /\b(zagueiro|defensor central|central|centre-back|center-back|central defender|centre back)\b/.test(
      t
    )
  ) {
    pos.add('ZAG');
  }
  if (
    /\b(lateral|ala|right-back|left-back|full-back|wing-back|right back|left back|full back)\b/.test(
      t
    )
  ) {
    pos.add('LAT');
  }
  if (/\b(volante|trinco|cabeça de área|defensive midfielder)\b/.test(t)) {
    pos.add('VOL');
  }
  if (
    /\b(meia|meio-campista|meio-campo|médio|armador|midfielder|attacking midfielder|playmaker)\b/.test(
      t
    )
  ) {
    // Se já marcou apenas volante por "defensive midfielder", não força MEI a menos que tenha meia/attacking
    if (!pos.has('VOL') || /\b(meia|attacking midfielder|central midfielder)\b/.test(t)) {
      pos.add('MEI');
    }
  }
  if (
    /\b(atacante|centroavante|ponta|avançado|artilheiro|forward|striker|winger|second striker)\b/.test(
      t
    )
  ) {
    pos.add('ATA');
  }
  if (pos.size === 0 && /\b(defender|defensor|defesa)\b/.test(t)) {
    pos.add('ZAG');
  }
  return Array.from(pos);
}

// Wikidata QIDs comuns para P413 (position played on team)
const WIKIDATA_POS_MAP = {
  Q201330: 'GOL', // goalkeeper
  Q336286: 'ZAG', // defender
  Q193592: 'MEI', // midfielder
  Q280658: 'ATA', // forward
  Q12299841: 'ZAG', // centre-back
  Q5508224: 'LAT', // full-back
  Q268258: 'LAT', // wing-back
  Q2827965: 'LAT', // left-back
  Q2827956: 'LAT', // right-back
  Q6008848: 'VOL', // defensive midfielder
  Q6011036: 'MEI', // attacking midfielder
  Q622747: 'MEI', // central midfielder
  Q852889: 'ATA', // winger
  Q15117302: 'ATA' // striker / centre-forward
};

function parseWikidataYear(snak) {
  const time = snak?.datavalue?.value?.time;
  if (!time) return null;
  const m = time.match(/([+-]\d{4})/);
  return m ? Math.abs(parseInt(m[1], 10)) : null;
}

function extractNauticoYearsFromWikitext(wikitext) {
  const years = new Set();

  // EN Infobox: | years3 = 2014–2015 ... | clubs3 = → [[Clube Náutico Capibaribe|Náutico]]
  const enLines = wikitext.split('\n');
  const yearsByIdx = {};
  const clubsByIdx = {};
  for (const line of enLines) {
    const ym = line.match(/\|\s*years(\d+)\s*=\s*(.+)/i);
    if (ym) yearsByIdx[ym[1]] = ym[2];
    const cm = line.match(/\|\s*clubs(\d+)\s*=\s*(.+)/i);
    if (cm) clubsByIdx[cm[1]] = cm[2];
  }
  for (const [idx, clubRaw] of Object.entries(clubsByIdx)) {
    if (/n[aá]utico/i.test(clubRaw) && !/n[aá]utico-rr/i.test(clubRaw)) {
      const yStr = yearsByIdx[idx] || '';
      const found = yStr.match(/\b(19\d{2}|20\d{2})\b/g);
      if (found) {
        const nums = found.map((n) => parseInt(n, 10));
        if (nums.length >= 2 && nums[1] >= nums[0] && nums[1] - nums[0] <= 15) {
          for (let y = nums[0]; y <= nums[1]; y++) years.add(y);
        } else {
          nums.forEach((y) => years.add(y));
        }
      }
    }
  }

  // Youth clubs check for base_timbu
  const isBase =
    /\|\s*(?:youthclubs\d*|categoriasdebase)\s*=[\s\S]*?(?=\n\|\s*\w+\s*=|\n\}\})/i.test(
      wikitext
    ) &&
    (() => {
      const matches =
        wikitext.match(
          /\|\s*(?:youthclubs\d*|categoriasdebase)\s*=[^\n]*(?:\n(?!\|\s*[a-z])[^\n]*)*/gi
        ) || [];
      return matches.some(
        (block) => /n[aá]utico/i.test(block) && !/n[aá]utico-rr/i.test(block)
      );
    })();

  return { years: Array.from(years).sort((a, b) => a - b), isBase };
}

function yearToDecade(y) {
  if (y < 1960) return 'pre60';
  if (y < 1970) return '1960s';
  if (y < 1980) return '1970s';
  if (y < 1990) return '1980s';
  if (y < 2000) return '1990s';
  if (y < 2010) return '2000s';
  if (y < 2020) return '2010s';
  return '2020s';
}

function slugify(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function main() {
  console.log('1/4 Buscando membros da categoria na Wikipedia PT e EN...');
  const [ptTitles, enTitles] = await Promise.all([
    fetchCategoryMembers('pt', 'Categoria:Futebolistas do Clube Náutico Capibaribe'),
    fetchCategoryMembers('en', 'Category:Clube Náutico Capibaribe players')
  ]);
  console.log(`   PT: ${ptTitles.length} páginas | EN: ${enTitles.length} páginas`);

  console.log('2/4 Baixando infobox e introdução (seção 0) em lotes de 50...');
  const [ptPages, enPages] = await Promise.all([
    fetchWikiPagesSection0('pt', ptTitles),
    fetchWikiPagesSection0('en', enTitles)
  ]);

  const allQids = [];
  for (const p of ptPages.values()) if (p.qid) allQids.push(p.qid);
  for (const p of enPages.values()) if (p.qid) allQids.push(p.qid);

  console.log('3/4 Consultando Wikidata (wbgetentities) para', new Set(allQids).size, 'atletas...');
  const wdEntities = await fetchWikidataEntities(allQids);

  // Agrupa por QID (ou por título quando não tiver QID)
  const mergedByKey = new Map();

  for (const p of ptPages.values()) {
    const key = p.qid || `pt:${p.title}`;
    mergedByKey.set(key, { qid: p.qid, pt: p, en: null });
  }
  for (const p of enPages.values()) {
    const key = p.qid || `en:${p.title}`;
    if (mergedByKey.has(key)) {
      mergedByKey.get(key).en = p;
    } else {
      mergedByKey.set(key, { qid: p.qid, pt: null, en: p });
    }
  }

  console.log('4/4 Processando', mergedByKey.size, 'jogadores únicos...');
  const generated = [];

  for (const [key, record] of mergedByKey.entries()) {
    const wd = record.qid ? wdEntities.get(record.qid) : null;
    const ptText = record.pt?.wikitext || '';
    const enText = record.en?.wikitext || '';

    // Ignora páginas que não são jogadores (ex: listas)
    if (
      /^(Lista de|List of|Categoria:|Category:)/i.test(
        record.pt?.title || record.en?.title || ''
      )
    ) {
      continue;
    }

    // Nome principal de exibição (prioriza título PT limpo > label PT no Wikidata > apelido infobox > título EN limpo)
    const ptCleanTitle = record.pt ? cleanWikiTitle(record.pt.title) : '';
    const enCleanTitle = record.en ? cleanWikiTitle(record.en.title) : '';
    const wdPtLabel =
      wd?.labels?.['pt-br']?.value || wd?.labels?.pt?.value || '';
    const wdEnLabel = wd?.labels?.en?.value || '';

    let displayName =
      ptCleanTitle ||
      cleanWikiTitle(wdPtLabel) ||
      enCleanTitle ||
      cleanWikiTitle(wdEnLabel);

    if (!displayName || displayName.length < 2) continue;

    // Nome completo
    const fullName =
      extractInfoboxField(ptText, ['nomecompleto']) ||
      extractInfoboxField(enText, ['fullname']) ||
      undefined;

    // Apelidos / Aliases
    const aliasSet = new Set();
    if (ptCleanTitle && ptCleanTitle !== displayName) aliasSet.add(ptCleanTitle);
    if (enCleanTitle && enCleanTitle !== displayName) aliasSet.add(enCleanTitle);
    if (wdPtLabel && cleanWikiTitle(wdPtLabel) !== displayName) {
      aliasSet.add(cleanWikiTitle(wdPtLabel));
    }
    for (const langKey of ['pt', 'pt-br', 'en']) {
      for (const a of wd?.aliases?.[langKey] || []) {
        const cleaned = cleanWikiTitle(a.value);
        if (cleaned && cleaned !== displayName && cleaned.length >= 2 && cleaned.length <= 36) {
          aliasSet.add(cleaned);
        }
      }
    }
    const infoboxApelido = extractInfoboxField(ptText, ['apelido']);
    if (infoboxApelido && infoboxApelido.length <= 30 && !infoboxApelido.includes(',')) {
      aliasSet.add(infoboxApelido);
    }

    // Posições
    const posSet = new Set();
    const posFieldPt = extractInfoboxField(ptText, ['posição', 'posicao']);
    const posFieldEn = extractInfoboxField(enText, ['position']);
    for (const p of mapPositionsFromText(posFieldPt + ' ' + posFieldEn)) {
      posSet.add(p);
    }
    if (posSet.size === 0) {
      for (const claim of wd?.claims?.P413 || []) {
        const posQid = claim.mainsnak?.datavalue?.value?.id;
        if (posQid && WIKIDATA_POS_MAP[posQid]) {
          posSet.add(WIKIDATA_POS_MAP[posQid]);
        }
      }
    }
    if (posSet.size === 0) {
      // Fallback: primeira frase do artigo
      const leadPt = stripWikiMarkup(ptText.slice(0, 900));
      const leadEn = stripWikiMarkup(enText.slice(0, 900));
      for (const p of mapPositionsFromText(leadPt + ' ' + leadEn)) {
        posSet.add(p);
      }
    }
    const positions = posSet.size > 0 ? Array.from(posSet) : ['MEI'];

    // Anos no Náutico (via Wikidata P54=Q73971 + EN Infobox)
    const yearsSet = new Set();
    for (const claim of wd?.claims?.P54 || []) {
      const teamId = claim.mainsnak?.datavalue?.value?.id;
      if (teamId === NAUTICO_QID) {
        const startY = parseWikidataYear(claim.qualifiers?.P580?.[0]);
        const endY = parseWikidataYear(claim.qualifiers?.P582?.[0]);
        if (startY && endY && endY >= startY && endY - startY <= 20) {
          for (let y = startY; y <= endY; y++) yearsSet.add(y);
        } else {
          if (startY) yearsSet.add(startY);
          if (endY) yearsSet.add(endY);
        }
      }
    }
    const enParsed = extractNauticoYearsFromWikitext(enText);
    const ptParsed = extractNauticoYearsFromWikitext(ptText);
    for (const y of enParsed.years) yearsSet.add(y);

    const nauticoYears = Array.from(yearsSet).sort((a, b) => a - b);

    // Se não achou ano exato da passagem, estima década pelo ano de nascimento + 24 anos
    let birthYear = null;
    const wdBirth = parseWikidataYear(wd?.claims?.P569?.[0]?.mainsnak);
    if (wdBirth) {
      birthYear = wdBirth;
    } else {
      const bm = (ptText + '\n' + enText).match(
        /(?:birth_date|datadenascimento)[^\n]*?\b(19\d{2}|200\d)\b/i
      );
      if (bm) birthYear = parseInt(bm[1], 10);
    }

    const decadesSet = new Set();
    for (const y of nauticoYears) decadesSet.add(yearToDecade(y));
    if (decadesSet.size === 0 && birthYear) {
      decadesSet.add(yearToDecade(birthYear + 24));
    }
    if (decadesSet.size === 0) {
      decadesSet.add('2000s');
    }
    const decades = Array.from(decadesSet);

    let yearsLabel = 'Passagem pelo Náutico';
    if (nauticoYears.length === 1) {
      yearsLabel = `${nauticoYears[0]}`;
    } else if (nauticoYears.length > 1) {
      const minY = nauticoYears[0];
      const maxY = nauticoYears[nauticoYears.length - 1];
      yearsLabel = minY === maxY ? `${minY}` : `${minY}–${maxY}`;
    } else if (birthYear) {
      yearsLabel = `Nasc. ${birthYear}`;
    }

    // Nacionalidade / Estrangeiro
    const tags = new Set();
    const citizenships = (wd?.claims?.P27 || [])
      .map((c) => c.mainsnak?.datavalue?.value?.id)
      .filter(Boolean);

    let isForeign = false;
    if (citizenships.length > 0) {
      if (!citizenships.includes(BRAZIL_QID)) {
        isForeign = true;
      }
    } else {
      const lead = (ptText.slice(0, 600) + ' ' + enText.slice(0, 600)).toLowerCase();
      if (
        !/\b(brasileir[oa]|brazilian)\b/.test(lead) &&
        /\b(uruguai[oa]|uruguayan|paraguai[oa]|paraguayan|argentin[oa]|argentine|colombian[oa]|chileno|chilean|peruan[oa]|peruvian|equatorian[oa]|ecuadorian|venezuelan[oa]|portugu[eê]s|portuguese|angolan[oa])\b/.test(
          lead
        )
      ) {
        isForeign = true;
      }
    }
    if (isForeign) tags.add('estrangeiro');
    if (enParsed.isBase || ptParsed.isBase) tags.add('base_timbu');

    // Tags automáticas seguras por anos confirmados no Náutico
    if (nauticoYears.some((y) => y >= 2007 && y <= 2009)) {
      tags.add('serie_a_2007_2009');
    }
    if (nauticoYears.some((y) => y === 2012 || y === 2013)) {
      tags.add('serie_a_2012_2013');
    }
    if (nauticoYears.includes(2006)) {
      tags.add('acesso_2006');
    }
    if (nauticoYears.includes(2011)) {
      tags.add('acesso_2011');
    }
    if (nauticoYears.some((y) => y >= 2024 && y <= 2026)) {
      tags.add('elenco_2024_2026');
    }
    if (nauticoYears.some((y) => y >= 1963 && y <= 1968)) {
      tags.add('hexa_60');
    }

    // Popularidade calibrada (1..84 para atletas automáticos; ídolos máximos curados ficam 85..99)
    const sitelinksCount = Object.keys(wd?.sitelinks || {}).length;
    const hasPtArticle = Boolean(record.pt);
    let popularity = 12;
    if (hasPtArticle) popularity += 16;
    popularity += Math.min(42, sitelinksCount * 2);
    if (nauticoYears.some((y) => y >= 2018)) popularity += 6;
    else if (nauticoYears.some((y) => y >= 2006)) popularity += 4;
    popularity = Math.max(4, Math.min(82, popularity));

    const posNamesPt = {
      GOL: 'Goleiro',
      ZAG: 'Zagueiro',
      LAT: 'Lateral',
      VOL: 'Volante',
      MEI: 'Meia',
      ATA: 'Atacante'
    };
    const posLabel = positions.map((p) => posNamesPt[p] || p).join('/');
    const note = `${posLabel}${
      isForeign ? ' estrangeiro' : ''
    } com passagem registrada pelo Clube Náutico Capibaribe (${yearsLabel}).`;

    generated.push({
      id: `wiki-${slugify(displayName)}-${(record.qid || slugify(key)).toLowerCase()}`,
      qid: record.qid || undefined,
      name: displayName,
      fullName,
      aliases: Array.from(aliasSet).slice(0, 6),
      positions,
      decades,
      yearsLabel,
      tags: Array.from(tags),
      popularity,
      note
    });
  }

  generated.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  const fileContent = `// ARQUIVO GERADO AUTOMATICAMENTE POR scripts/sync-nautico-players.mjs
// Fonte: APIs oficiais da Wikipedia PT, Wikipedia EN e Wikidata (Q73971 - Clube Náutico Capibaribe)
// Total extraído: ${generated.length} jogadores verificados.

import type { NauticoPlayer } from './players';

export const GENERATED_WIKI_PLAYERS: (NauticoPlayer & { qid?: string })[] = ${JSON.stringify(
    generated,
    null,
    2
  )};
`;

  fs.writeFileSync(OUT_FILE, fileContent, 'utf8');
  console.log(`✓ Concluído! ${generated.length} jogadores salvos em ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
