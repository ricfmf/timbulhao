import { NAUTICO_PLAYERS, NauticoPlayer } from '../data/players';
import { GamePrompt, getEligiblePlayers } from '../data/prompts';

export type RarityTierId =
  | 'miss'
  | 'obvious'
  | 'trap'
  | 'starter'
  | 'memory'
  | 'root'
  | 'timbulhao';

export interface RarityScore {
  tierId: RarityTierId;
  tierLabel: string;
  points: number;
  depthMeters: number;
  description: string;
}

export interface AnswerEvaluation {
  status: 'correct' | 'wrong_prompt' | 'unknown' | 'duplicate' | 'timeout';
  matchedPlayer?: NauticoPlayer;
  rarity: RarityScore;
  feedback: string;
}

export const RARITY_TIERS: Record<RarityTierId, RarityScore> = {
  miss: {
    tierId: 'miss',
    tierLabel: 'FORA DOS AFLITOS',
    points: 0,
    depthMeters: 0,
    description: 'Não afundou! Resposta inválida ou tempo esgotado.'
  },
  obvious: {
    tierId: 'obvious',
    tierLabel: 'ÓBVIO DA TORCIDA',
    points: 10,
    depthMeters: 100,
    description: 'O primeiro nome que vem na cabeça da arquibancada.'
  },
  trap: {
    tierId: 'trap',
    tierLabel: 'ARMADILHA ALVIRRUBRA',
    points: 15,
    depthMeters: 150,
    description: 'Tentou fugir do mais óbvio, mas muita gente pensou igual!'
  },
  starter: {
    tierId: 'starter',
    tierLabel: 'TITULAR DOS AFLITOS',
    points: 35,
    depthMeters: 350,
    description: 'Boa lembrança! Nome sólido da história alvirrubra.'
  },
  memory: {
    tierId: 'memory',
    tierLabel: 'MEMÓRIA ALVIRRUBRA',
    points: 65,
    depthMeters: 650,
    description: 'Puxou fundo na memória! Poucos lembram de primeira.'
  },
  root: {
    tierId: 'root',
    tierLabel: 'RAIZ DO CAPIBARIBE',
    points: 85,
    depthMeters: 850,
    description: 'Conhecimento pesado de arquibancada raiz!'
  },
  timbulhao: {
    tierId: 'timbulhao',
    tierLabel: '1 EM UM TIMBULHÃO!',
    points: 100,
    depthMeters: 1000,
    description: 'Joia raríssima! Mergulho máximo até o fundo do Capibaribe!'
  }
};

export function normalizeText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix: number[][] = Array.from({ length: a.length + 1 }, () =>
    new Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function getCandidateStrings(player: NauticoPlayer): string[] {
  const candidates = new Set<string>();
  candidates.add(normalizeText(player.name));
  if (player.fullName) {
    candidates.add(normalizeText(player.fullName));
  }
  for (const alias of player.aliases) {
    candidates.add(normalizeText(alias));
  }
  return Array.from(candidates).filter(Boolean);
}

function findPlayerInPool(
  normalizedInput: string,
  pool: NauticoPlayer[],
  usedPlayerIds?: Set<string>
): NauticoPlayer | undefined {
  if (!normalizedInput || normalizedInput.length < 2) return undefined;

  // 1. Match exato por nome, nome completo ou apelido (prioriza atleta ainda não usado em caso de homônimos)
  const exactMatches = pool.filter((player) =>
    getCandidateStrings(player).includes(normalizedInput)
  );
  if (exactMatches.length > 0) {
    const unused = usedPlayerIds
      ? exactMatches.find((p) => !usedPlayerIds.has(p.id))
      : undefined;
    return unused ?? exactMatches[0];
  }

  // 2. Match por sobrenome/token único com pelo menos 5 letras
  if (normalizedInput.length >= 5 && !normalizedInput.includes(' ')) {
    const tokenMatches = pool.filter((player) => {
      const nameTokens = normalizeText(player.name).split(' ');
      return nameTokens.includes(normalizedInput);
    });
    if (tokenMatches.length === 1) {
      return tokenMatches[0];
    }
  }

  // 3. Tolerância a pequenos erros de digitação (Levenshtein)
  const maxDist = normalizedInput.length >= 8 ? 2 : normalizedInput.length >= 4 ? 1 : 0;
  if (maxDist > 0) {
    let bestPlayer: NauticoPlayer | undefined;
    let bestDist = maxDist + 1;

    for (const player of pool) {
      for (const candidate of getCandidateStrings(player)) {
        if (Math.abs(candidate.length - normalizedInput.length) > maxDist) continue;
        const dist = levenshtein(normalizedInput, candidate);
        if (
          dist < bestDist ||
          (dist === bestDist &&
            bestPlayer &&
            usedPlayerIds?.has(bestPlayer.id) &&
            !usedPlayerIds?.has(player.id))
        ) {
          bestDist = dist;
          bestPlayer = player;
        }
      }
    }
    if (bestPlayer && bestDist <= maxDist) {
      return bestPlayer;
    }
  }

  return undefined;
}

export function calculateRarityForPrompt(
  player: NauticoPlayer,
  prompt: GamePrompt
): RarityScore {
  if (prompt.gemIds?.includes(player.id)) {
    return RARITY_TIERS.timbulhao;
  }
  if (prompt.trapIds?.includes(player.id)) {
    return RARITY_TIERS.trap;
  }

  const eligible = getEligiblePlayers(prompt); // Ordenado do mais famoso ao mais raro
  const index = eligible.findIndex((p) => p.id === player.id);
  const total = eligible.length;

  if (index === -1 || total === 0) return RARITY_TIERS.miss;
  if (total <= 1) return RARITY_TIERS.timbulhao;

  // Posição relativa: 0.0 = mais óbvio da lista, 1.0 = mais raro da lista
  const percentile = index / (total - 1);
  const isLargePool = total >= 60;

  if (player.popularity >= 92 || percentile <= (isLargePool ? 0.06 : 0.14)) {
    return RARITY_TIERS.obvious;
  }
  if (percentile <= (isLargePool ? 0.15 : 0.26)) {
    return RARITY_TIERS.trap;
  }
  if (percentile <= (isLargePool ? 0.42 : 0.52)) {
    return RARITY_TIERS.starter;
  }
  if (percentile <= (isLargePool ? 0.70 : 0.76)) {
    return RARITY_TIERS.memory;
  }
  if (percentile <= (isLargePool ? 0.89 : 0.91)) {
    return RARITY_TIERS.root;
  }
  return RARITY_TIERS.timbulhao;
}

export function evaluateAnswer(
  rawInput: string,
  prompt: GamePrompt,
  usedPlayerIds: Set<string>
): AnswerEvaluation {
  const normalized = normalizeText(rawInput);
  if (!normalized) {
    return {
      status: 'unknown',
      rarity: RARITY_TIERS.miss,
      feedback: 'Digite o nome de um jogador do Náutico!'
    };
  }

  const eligiblePool = getEligiblePlayers(prompt);

  // Prioriza match dentro dos jogadores elegíveis para a pergunta atual
  // (evita ambiguidade entre homônimos como Vagner goleiro vs Vagner Silva zagueiro)
  const matchedEligible = findPlayerInPool(normalized, eligiblePool, usedPlayerIds);

  if (matchedEligible) {
    if (usedPlayerIds.has(matchedEligible.id)) {
      return {
        status: 'duplicate',
        matchedPlayer: matchedEligible,
        rarity: RARITY_TIERS.miss,
        feedback: `Você já usou ${matchedEligible.name} nesta rodada!`
      };
    }

    const rarity = calculateRarityForPrompt(matchedEligible, prompt);
    return {
      status: 'correct',
      matchedPlayer: matchedEligible,
      rarity,
      feedback: `${matchedEligible.name} (${matchedEligible.yearsLabel}) — ${matchedEligible.note}`
    };
  }

  // Verifica se o jogador existe na base geral do Náutico, mas não cumpre a pergunta atual
  const matchedAny = findPlayerInPool(normalized, NAUTICO_PLAYERS);
  if (matchedAny) {
    return {
      status: 'wrong_prompt',
      matchedPlayer: matchedAny,
      rarity: RARITY_TIERS.miss,
      feedback: `${matchedAny.name} jogou no Náutico (${matchedAny.yearsLabel}), mas não se encaixa nesta pergunta!`
    };
  }

  return {
    status: 'unknown',
    rarity: RARITY_TIERS.miss,
    feedback: `"${rawInput.trim()}" não foi encontrado na base do Timbu.`
  };
}
