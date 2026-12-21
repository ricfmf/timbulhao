import { NAUTICO_PLAYERS, NauticoPlayer } from './players';

export interface GamePrompt {
  id: string;
  title: string;
  subtitle?: string;
  filter: (player: NauticoPlayer) => boolean;
  /** Jogadores "Armadilha Alvirrubra" (Too Clever - 150m): parece esperto, mas muita gente chuta */
  trapIds?: string[];
  /** Joias curadas ("1 em um TIMBULHÃO!" - 1000m): raras, reais e satisfatórias de lembrar */
  gemIds?: string[];
}

export const GAME_PROMPTS: GamePrompt[] = [
  {
    id: 'atacante-geral',
    title: 'Cite um atacante do Náutico, do passado ou presente',
    filter: (p) => p.positions.includes('ATA'),
    trapIds: ['acosta', 'ortigoza', 'wallace-pernambucano'],
    gemIds: ['ivson', 'ivanildo', 'rinaldo', 'jeferson-nem', 'benjamin-borasi']
  },
  {
    id: 'goleiro-geral',
    title: 'Cite um goleiro que já defendeu o Náutico',
    filter: (p) => p.positions.includes('GOL'),
    trapIds: ['lucas-perri', 'julio-cesar'],
    gemIds: ['waldemar', 'bruno-goleiro', 'nilson-goleiro', 'gaston-guruceaga']
  },
  {
    id: 'campeao-serie-c-2019',
    title: 'Cite um jogador campeão da Série C de 2019 pelo Náutico',
    filter: (p) => p.tags.includes('campeao_serie_c_2019'),
    trapIds: ['wallace-pernambucano', 'hereda'],
    gemIds: ['wilian-simoes', 'fernando-lombardi', 'diego-silva', 'jimenez', 'jeferson-nem']
  },
  {
    id: 'hexa-1963-1968',
    title: 'Cite um jogador do Hexacampeonato Pernambucano (1963–1968)',
    filter: (p) => p.tags.includes('hexa_60'),
    trapIds: ['nado', 'ivan-brondi'],
    gemIds: ['waldemar', 'fraga', 'clovis', 'mauro-calixto', 'rinaldo']
  },
  {
    id: 'estrangeiro-timbu',
    title: 'Cite um jogador estrangeiro que já vestiu a camisa do Náutico',
    filter: (p) => p.tags.includes('estrangeiro'),
    trapIds: ['ortigoza'],
    gemIds: ['patricio-nunez', 'benjamin-borasi', 'jimenez']
  },
  {
    id: 'artilheiro-100-gols',
    title: 'Cite um jogador com mais de 100 gols na história do Náutico',
    filter: (p) => p.tags.includes('artilheiro_100'),
    trapIds: ['bizu'],
    gemIds: ['ivanildo', 'ivson', 'nino']
  },
  {
    id: 'serie-a-2012-2013',
    title: 'Cite um jogador que disputou a Série A de 2012 ou 2013 pelo Náutico',
    filter: (p) => p.tags.includes('serie_a_2012_2013'),
    trapIds: ['souza-ferrugem', 'douglas-santos'],
    gemIds: ['marlon', 'auremir', 'joao-ananias', 'gledson']
  },
  {
    id: 'bicampeao-2021-2022',
    title: 'Cite um campeão pernambucano pelo Náutico em 2021 ou 2022',
    filter: (p) => p.tags.includes('bicampeao_2021_2022'),
    trapIds: ['erick', 'vinicius', 'lucas-perri'],
    gemIds: ['carlao', 'junior-tavares', 'giovanny', 'guillermo-paiva']
  },
  {
    id: 'serie-a-2007-2009',
    title: 'Cite um jogador do Náutico na Série A entre 2007 e 2009',
    filter: (p) => p.tags.includes('serie_a_2007_2009'),
    trapIds: ['carlinhos-bala', 'geraldo'],
    gemIds: ['ticao', 'vagner-silva', 'sidny', 'gilmar-atacante']
  },
  {
    id: 'base-alvirrubra',
    title: 'Cite um jogador revelado ou formado na base do Náutico',
    filter: (p) => p.tags.includes('base_timbu'),
    trapIds: ['erick', 'douglas-santos'],
    gemIds: ['jeferson-nem', 'bruno-goleiro', 'thalissinho', 'kayon']
  },
  {
    id: 'acesso-2006',
    title: 'Cite um jogador da campanha do acesso à Série A em 2006',
    filter: (p) => p.tags.includes('acesso_2006'),
    trapIds: ['capixaba', 'felipe-atacante'],
    gemIds: ['vagner-rosa', 'sergio-manoel', 'marcelo-ramos', 'sidny']
  },
  {
    id: 'zagueiro-ou-lateral',
    title: 'Cite um zagueiro ou lateral da história do Náutico',
    filter: (p) => p.positions.includes('ZAG') || p.positions.includes('LAT'),
    trapIds: ['camutanga', 'hereda', 'douglas-santos'],
    gemIds: ['fraga', 'turatto', 'thiago-ennes', 'wilian-simoes', 'igor-fernandes']
  },
  {
    id: 'meia-ou-volante',
    title: 'Cite um volante ou meia que jogou pelo Náutico',
    filter: (p) => p.positions.includes('VOL') || p.positions.includes('MEI'),
    trapIds: ['souza-ferrugem', 'ivan-brondi', 'rhaldney'],
    gemIds: ['vagner-rosa', 'chicao', 'junior-timbo', 'patricio-nunez']
  },
  {
    id: 'elenco-recente-2024-2026',
    title: 'Cite um jogador que atuou pelo Náutico entre 2024 e 2026',
    filter: (p) => p.tags.includes('elenco_2024_2026'),
    trapIds: ['vinicius', 'patrick-allan', 'bruno-mezenga'],
    gemIds: ['patricio-nunez', 'benjamin-borasi', 'igor-fernandes', 'fagner-alemao']
  },
  {
    id: 'campeao-pe-2000s',
    title: 'Cite um campeão pernambucano pelo Náutico em 2001, 2002 ou 2004',
    filter: (p) => p.tags.includes('campeao_pe_2000s'),
    trapIds: ['jorge-henrique', 'sangaletti'],
    gemIds: ['turatto', 'chicao', 'nilson-goleiro', 'marco-antonio']
  },
  {
    id: 'anos-70-80-90',
    title: 'Cite um jogador do Náutico das décadas de 1970, 1980 ou 1990',
    filter: (p) =>
      p.decades.includes('1970s') ||
      p.decades.includes('1980s') ||
      p.decades.includes('1990s'),
    trapIds: ['baiano', 'jorge-mendonca'],
    gemIds: ['lourival', 'mirandinha', 'nivaldo']
  },
  {
    id: 'campeao-pe-2018',
    title: 'Cite um campeão pernambucano de 2018 pelo Náutico',
    filter: (p) => p.tags.includes('campeao_pe_2018'),
    trapIds: ['wallace-pernambucano', 'camutanga'],
    gemIds: ['junior-timbo', 'thiago-ennes', 'bruno-goleiro']
  },
  {
    id: 'capitaes-timbu',
    title: 'Cite um jogador que foi capitão do Náutico em campanhas marcantes',
    filter: (p) => p.tags.includes('capitao_historico'),
    trapIds: ['camutanga', 'ivan-brondi'],
    gemIds: ['lourival', 'josa', 'victor-ferraz', 'fernando-carvalheira']
  },
  {
    id: 'zagueiro-timbu',
    title: 'Cite um zagueiro que já vestiu a camisa do Náutico',
    filter: (p) => p.positions.includes('ZAG'),
    trapIds: ['ronaldo-alves', 'wagner-leonardo'],
    gemIds: ['fraga', 'turatto', 'mauro-calixto', 'diego-silva']
  },
  {
    id: 'lateral-timbu',
    title: 'Cite um lateral (direito ou esquerdo) da história do Náutico',
    filter: (p) => p.positions.includes('LAT'),
    trapIds: ['douglas-santos', 'marinho-chagas'],
    gemIds: ['clovis', 'thiago-ennes', 'wilian-simoes']
  },
  {
    id: 'decada-2000',
    title: 'Cite um jogador que atuou pelo Náutico nos anos 2000 (2000–2009)',
    filter: (p) => p.decades.includes('2000s'),
    trapIds: ['acosta', 'jorge-henrique', 'carlinhos-bala'],
    gemIds: ['turatto', 'vagner-rosa', 'chicao']
  },
  {
    id: 'decada-2010',
    title: 'Cite um jogador que atuou pelo Náutico nos anos 2010 (2010–2019)',
    filter: (p) => p.decades.includes('2010s'),
    trapIds: ['ortigoza', 'wallace-pernambucano', 'souza-ferrugem'],
    gemIds: ['thiago-ennes', 'junior-timbo', 'marlon']
  },
  {
    id: 'inicial-m',
    title: 'Cite um jogador da história do Náutico cujo nome comece com M',
    filter: (p) => /^m/i.test(p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')),
    trapIds: ['marinho-chagas', 'muriel'],
    gemIds: ['mauro-calixto', 'marlon']
  },
  {
    id: 'inicial-j',
    title: 'Cite um jogador da história do Náutico cujo nome comece com J',
    filter: (p) => /^j/i.test(p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')),
    trapIds: ['jorge-henrique', 'julio-cesar', 'jefferson-goleiro'],
    gemIds: ['junior-timbo', 'jeferson-nem', 'jimenez']
  },
  {
    id: 'inicial-r',
    title: 'Cite um jogador da história do Náutico cujo nome comece com R',
    filter: (p) => /^r/i.test(p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')),
    trapIds: ['rony', 'rhaldney', 'ronaldo-alves'],
    gemIds: ['rinaldo', 'renan-oliveira']
  }
];

export function getEligiblePlayers(prompt: GamePrompt): NauticoPlayer[] {
  return NAUTICO_PLAYERS.filter(prompt.filter).sort(
    (a, b) => b.popularity - a.popularity
  );
}

/**
 * Seleciona 7 perguntas determinísticas para o Desafio Diário com base na data local (YYYY-MM-DD).
 */
export function getDailyPrompts(dateStr: string): GamePrompt[] {
  let seed = 1901;
  for (let i = 0; i < dateStr.length; i++) {
    seed = (seed * 31 + dateStr.charCodeAt(i)) >>> 0;
  }
  const pool = [...GAME_PROMPTS];
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 7);
}

/**
 * Seleciona 7 perguntas aleatórias para o Modo Livre.
 */
export function getRandomPrompts(): GamePrompt[] {
  const pool = [...GAME_PROMPTS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 7);
}
