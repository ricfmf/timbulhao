import React, { useEffect, useMemo, useRef, useState } from 'react';
import { NAUTICO_PLAYERS, NauticoPlayer } from './data/players';
import {
  GAME_PROMPTS,
  GamePrompt,
  getDailyPrompts,
  getEligiblePlayers,
  getRandomPrompts
} from './data/prompts';
import {
  AnswerEvaluation,
  calculateRarityForPrompt,
  evaluateAnswer,
  RARITY_TIERS,
  RarityTierId
} from './utils/matcher';
import { TimbuMascot } from './components/TimbuMascot';

type GameMode = 'daily' | 'free';
type Phase = 'playing' | 'reveal' | 'summary';

interface RoundRecord {
  prompt: GamePrompt;
  rawAnswer: string;
  evaluation: AnswerEvaluation;
  gemExample?: NauticoPlayer;
  obviousExample?: NauticoPlayer;
}

const QUESTION_TIME_SECONDS = 30;

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateBR(dateStr: string): string {
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function getTierEmoji(tierId: RarityTierId): string {
  switch (tierId) {
    case 'timbulhao':
      return '💎';
    case 'root':
      return '🔥';
    case 'memory':
      return '🔴';
    case 'starter':
      return '⚪';
    case 'trap':
      return '⚠️';
    case 'obvious':
      return '🛟';
    default:
      return '❌';
  }
}

function getFinalRankTitle(totalMeters: number): {
  title: string;
  subtitle: string;
} {
  if (totalMeters >= 5600) {
    return {
      title: 'ENCICLOPÉDIA DOS AFLITOS',
      subtitle: 'Você conhece até quem cortava a grama na Rosa e Silva!'
    };
  }
  if (totalMeters >= 4200) {
    return {
      title: 'RAIZ DO CAPIBARIBE',
      subtitle: 'Memória alvirrubra pesada! Respeito máximo na arquibancada.'
    };
  }
  if (totalMeters >= 2600) {
    return {
      title: 'TITULAR DO TIMBU',
      subtitle: 'Mandou bem! Misturou ídolos históricos com boas lembranças.'
    };
  }
  if (totalMeters >= 1100) {
    return {
      title: 'TORCEDOR DE CLÁSSICO',
      subtitle: 'Garantiu os nomes mais famosos, mas ficou na parte rasa!'
    };
  }
  return {
    title: 'FICOU NA BEIRA DO RIO',
    subtitle: 'O Timbu mal molhou o pé! Tente lembrar nomes menos óbvios.'
  };
}

export const App: React.FC = () => {
  const todayStr = useMemo(() => getTodayDateString(), []);
  const [mode, setMode] = useState<GameMode>('daily');
  const [prompts, setPrompts] = useState<GamePrompt[]>(() =>
    getDailyPrompts(getTodayDateString())
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('playing');
  const [inputValue, setInputValue] = useState('');
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SECONDS);
  const [records, setRecords] = useState<RoundRecord[]>([]);
  const [showHelp, setShowHelp] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [isDivingAnim, setIsDivingAnim] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  const currentPrompt = prompts[currentIndex];

  const usedPlayerIds = useMemo(() => {
    const set = new Set<string>();
    for (const r of records) {
      if (r.evaluation.status === 'correct' && r.evaluation.matchedPlayer) {
        set.add(r.evaluation.matchedPlayer.id);
      }
    }
    return set;
  }, [records]);

  const totalMeters = useMemo(
    () => records.reduce((acc, r) => acc + r.evaluation.rarity.depthMeters, 0),
    [records]
  );

  // Carrega resultado salvo do Desafio Diário no navegador (se já concluiu hoje)
  useEffect(() => {
    if (mode !== 'daily') return;
    try {
      const saved = localStorage.getItem(`timbulhao_daily_${todayStr}`);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          promptIds: string[];
          answers: { rawAnswer: string; status: string }[];
        };
        if (parsed.promptIds?.length === 7 && parsed.answers?.length === 7) {
          const dailyPrompts = getDailyPrompts(todayStr);
          const used = new Set<string>();
          const rebuilt: RoundRecord[] = dailyPrompts.map((p, idx) => {
            const savedAns = parsed.answers[idx];
            const eligible = getEligiblePlayers(p);
            const gemExample =
              eligible.find((pl) => p.gemIds?.includes(pl.id)) ??
              eligible[eligible.length - 1];
            const obviousExample = eligible[0];

            if (savedAns.status === 'timeout') {
              return {
                prompt: p,
                rawAnswer: '',
                evaluation: {
                  status: 'timeout',
                  rarity: RARITY_TIERS.miss,
                  feedback: 'Tempo esgotado!'
                },
                gemExample,
                obviousExample
              };
            }
            const ev = evaluateAnswer(savedAns.rawAnswer, p, used);
            if (ev.status === 'correct' && ev.matchedPlayer) {
              used.add(ev.matchedPlayer.id);
            }
            return {
              prompt: p,
              rawAnswer: savedAns.rawAnswer,
              evaluation: ev,
              gemExample,
              obviousExample
            };
          });
          setPrompts(dailyPrompts);
          setRecords(rebuilt);
          setCurrentIndex(6);
          setPhase('summary');
        }
      }
    } catch {
      // ignora erro de localStorage
    }
  }, [mode, todayStr]);

  // Foco automático no input ao iniciar pergunta ou no botão próxima ao revelar
  useEffect(() => {
    if (phase === 'playing' && !showHelp) {
      inputRef.current?.focus();
    } else if (phase === 'reveal' && !showHelp) {
      nextBtnRef.current?.focus();
    }
  }, [phase, currentIndex, showHelp]);

  // Cronômetro por pergunta
  useEffect(() => {
    if (phase !== 'playing' || showHelp) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, currentIndex, showHelp]);

  function buildPromptExamples(prompt: GamePrompt) {
    const eligible = getEligiblePlayers(prompt);
    const gemExample =
      eligible.find(
        (pl) => calculateRarityForPrompt(pl, prompt).tierId === 'timbulhao'
      ) ?? eligible[eligible.length - 1];
    const obviousExample = eligible[0];
    return { gemExample, obviousExample };
  }

  function persistDailyIfCompleted(nextRecords: RoundRecord[]) {
    if (mode !== 'daily' || nextRecords.length !== 7) return;
    try {
      localStorage.setItem(
        `timbulhao_daily_${todayStr}`,
        JSON.stringify({
          promptIds: prompts.map((p) => p.id),
          answers: nextRecords.map((r) => ({
            rawAnswer: r.rawAnswer,
            status: r.evaluation.status
          }))
        })
      );
    } catch {
      // ignora
    }
  }

  function triggerDiveAnimation() {
    setIsDivingAnim(true);
    window.setTimeout(() => setIsDivingAnim(false), 900);
  }

  function handleTimeout() {
    if (!currentPrompt || phase !== 'playing') return;
    const { gemExample, obviousExample } = buildPromptExamples(currentPrompt);
    const newRecord: RoundRecord = {
      prompt: currentPrompt,
      rawAnswer: '',
      evaluation: {
        status: 'timeout',
        rarity: RARITY_TIERS.miss,
        feedback: 'O cronômetro zerou antes do chute!'
      },
      gemExample,
      obviousExample
    };
    const nextRecords = [...records, newRecord];
    setRecords(nextRecords);
    persistDailyIfCompleted(nextRecords);
    setPhase('reveal');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!currentPrompt || phase !== 'playing') return;
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const evaluation = evaluateAnswer(trimmed, currentPrompt, usedPlayerIds);
    const { gemExample, obviousExample } = buildPromptExamples(currentPrompt);

    const newRecord: RoundRecord = {
      prompt: currentPrompt,
      rawAnswer: trimmed,
      evaluation,
      gemExample,
      obviousExample
    };

    if (evaluation.rarity.depthMeters > 0) {
      triggerDiveAnimation();
    }

    const nextRecords = [...records, newRecord];
    setRecords(nextRecords);
    persistDailyIfCompleted(nextRecords);
    setPhase('reveal');
  }

  function handleNextQuestion() {
    if (currentIndex + 1 >= prompts.length) {
      setPhase('summary');
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setInputValue('');
    setTimeLeft(QUESTION_TIME_SECONDS);
    setPhase('playing');
  }

  function startMode(targetMode: GameMode, forceResetDaily = false) {
    if (targetMode === 'daily' && forceResetDaily) {
      try {
        localStorage.removeItem(`timbulhao_daily_${todayStr}`);
      } catch {
        // ignora
      }
    }
    setMode(targetMode);
    setPrompts(
      targetMode === 'daily' ? getDailyPrompts(todayStr) : getRandomPrompts()
    );
    setRecords([]);
    setCurrentIndex(0);
    setInputValue('');
    setTimeLeft(QUESTION_TIME_SECONDS);
    setCopiedShare(false);
    setPhase('playing');
  }

  function handleCopyShare() {
    const header =
      mode === 'daily'
        ? `🇦🇹 TIMBULHÃO — Desafio Diário (${formatDateBR(todayStr)})`
        : `🇦🇹 TIMBULHÃO — Modo Livre`;
    const lines = records.map(
      (r, i) =>
        `${i + 1}. ${getTierEmoji(r.evaluation.rarity.tierId)} ${
          r.evaluation.rarity.depthMeters
        }m (${r.evaluation.rarity.tierLabel})`
    );
    const text = `${header}\nProfundidade total: ${totalMeters}m / 7000m\n\n${lines.join(
      '\n'
    )}\n\n▼ respostas mais raras afundam mais ▼`;

    navigator.clipboard?.writeText(text).then(() => {
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2500);
    });
  }

  const lastRecord = records[records.length - 1];
  // Posição vertical do Timbu na cena (afunda conforme acumula metros de 0 a 7000m)
  const mascotProgressPercent = Math.min(100, Math.round((totalMeters / 5500) * 100));

  return (
    <div className="game-viewport">
      {/* Camada de fundo: Estádio dos Aflitos em Pixel Art */}
      <div className="stadium-bg" aria-hidden="true" />
      <div className="pixel-scanlines" aria-hidden="true" />

      {/* Topo: Barra discreta de modo e ajuda */}
      <header className="top-nav">
        <div className="mode-switcher">
          <button
            type="button"
            className={`pixel-chip ${mode === 'daily' ? 'active' : ''}`}
            onClick={() => startMode('daily')}
          >
            DIÁRIO
          </button>
          <button
            type="button"
            className={`pixel-chip ${mode === 'free' ? 'active' : ''}`}
            onClick={() => startMode('free')}
          >
            MODO LIVRE
          </button>
        </div>

        <div className="top-right-group">
          <span className="db-badge" title="Jogadores verificados do Náutico na base">
            {NAUTICO_PLAYERS.length} ATLETAS • {GAME_PROMPTS.length} TEMAS
          </span>
          <button
            type="button"
            className="pixel-chip help-btn"
            onClick={() => setShowHelp((s) => !s)}
          >
            {showHelp ? 'FECHAR ✕' : '? REGRAS'}
          </button>
        </div>
      </header>

      {/* Logo Principal estilo NINERILLION */}
      <div className="logo-block">
        <h1 className="pixel-logo" data-text="TIMBULHÃO">
          TIMBULHÃO
        </h1>
      </div>

      {/* Área Central do Jogo */}
      <main className="stage-area">
        {phase !== 'summary' && currentPrompt && (
          <section className="prompt-plaque" aria-live="polite">
            <div className="plaque-inner">
              <div className="prompt-counter">
                PERGUNTA {currentIndex + 1} DE {prompts.length}
                {mode === 'daily' ? ` • ${formatDateBR(todayStr)}` : ' • LIVRE'}
              </div>

              <h2 className="prompt-question">{currentPrompt.title}</h2>

              <div className="prompt-tagline">
                <span>▼</span> respostas mais raras afundam mais <span>▼</span>
              </div>
            </div>
          </section>
        )}

        {/* Card de revelação logo após cada resposta */}
        {phase === 'reveal' && lastRecord && (
          <section
            className={`reveal-card tier-${lastRecord.evaluation.rarity.tierId}`}
            aria-live="assertive"
          >
            <div className="reveal-header">
              <span className="reveal-tier-badge">
                {getTierEmoji(lastRecord.evaluation.rarity.tierId)}{' '}
                {lastRecord.evaluation.rarity.tierLabel}
              </span>
              <span className="reveal-meters">
                +{lastRecord.evaluation.rarity.depthMeters}m
              </span>
            </div>

            <p className="reveal-feedback">{lastRecord.evaluation.feedback}</p>

            <div className="reveal-hints">
              {lastRecord.obviousExample && (
                <span>
                  Óbvio (100m): <strong>{lastRecord.obviousExample.name}</strong>
                </span>
              )}
              {lastRecord.gemExample && (
                <span>
                  Joia 1.000m: <strong>{lastRecord.gemExample.name}</strong>
                </span>
              )}
            </div>

            <button
              ref={nextBtnRef}
              type="button"
              className="dive-btn next-btn"
              onClick={handleNextQuestion}
            >
              {currentIndex + 1 >= prompts.length
                ? 'VER RESULTADO FINAL ▶'
                : 'PRÓXIMA PERGUNTA ▶'}
            </button>
          </section>
        )}

        {/* Tela Final de Resumo da Rodada */}
        {phase === 'summary' && (
          <section className="summary-plaque">
            <div className="summary-top">
              <div className="prompt-counter">
                {mode === 'daily'
                  ? `DESAFIO DIÁRIO • ${formatDateBR(todayStr)}`
                  : 'MODO LIVRE • FIM DE MERGULHO'}
              </div>
              <div className="summary-total-meters">{totalMeters}m</div>
              <div className="summary-rank-title">
                {getFinalRankTitle(totalMeters).title}
              </div>
              <p className="summary-rank-sub">
                {getFinalRankTitle(totalMeters).subtitle}
              </p>
            </div>

            <ul className="summary-list">
              {records.map((rec, idx) => (
                <li
                  key={`${rec.prompt.id}-${idx}`}
                  className={`summary-row tier-${rec.evaluation.rarity.tierId}`}
                >
                  <div className="summary-row-q">
                    <span className="summary-q-num">#{idx + 1}</span>
                    <span>{rec.prompt.title}</span>
                  </div>
                  <div className="summary-row-ans">
                    <span className="summary-player">
                      {getTierEmoji(rec.evaluation.rarity.tierId)}{' '}
                      {rec.evaluation.matchedPlayer
                        ? rec.evaluation.matchedPlayer.name
                        : rec.rawAnswer
                        ? `"${rec.rawAnswer}"`
                        : 'Tempo esgotado'}
                    </span>
                    <span className="summary-depth">
                      +{rec.evaluation.rarity.depthMeters}m
                    </span>
                  </div>
                  {rec.gemExample &&
                    rec.evaluation.rarity.tierId !== 'timbulhao' && (
                      <div className="summary-gem-tip">
                        Joia 1.000m possível: <strong>{rec.gemExample.name}</strong> (
                        {rec.gemExample.yearsLabel})
                      </div>
                    )}
                </li>
              ))}
            </ul>

            <div className="summary-actions">
              <button
                type="button"
                className="dive-btn share-btn"
                onClick={handleCopyShare}
              >
                {copiedShare ? 'RESULTADO COPIADO! ✓' : 'COMPARTILHAR RESULTADO'}
              </button>
              <button
                type="button"
                className="pixel-secondary-btn"
                onClick={() => startMode('free')}
              >
                NOVA RODADA (LIVRE)
              </button>
              {mode === 'daily' && (
                <button
                  type="button"
                  className="pixel-ghost-btn"
                  onClick={() => startMode('daily', true)}
                >
                  REFAZER DIÁRIO
                </button>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Mascote Timbu com corrente CNC afundando pelo estádio conforme a pontuação */}
      {phase !== 'summary' && (
        <aside
          className="mascot-rail"
          style={
            {
              '--dive-progress': `${mascotProgressPercent}%`
            } as React.CSSProperties
          }
        >
          <div className="rail-track" aria-hidden="true" />
          <div className="mascot-carrier">
            <TimbuMascot
              depthMeters={totalMeters}
              tierId={lastRecord?.evaluation.rarity.tierId}
              isDiving={isDivingAnim}
            />
          </div>
        </aside>
      )}

      {/* Barra Inferior estilo NINERILLION: Timer circular + Input vermelho + Botão DIVE/MERGULHAR */}
      {phase === 'playing' && (
        <footer className="bottom-bar-wrap">
          <form className="bottom-bar" onSubmit={handleSubmit} autoComplete="off">
            <div
              className={`timer-circle ${timeLeft <= 8 ? 'is-urgent' : ''}`}
              aria-label={`Tempo restante: ${timeLeft} segundos`}
            >
              <span>{timeLeft}</span>
            </div>

            <input
              ref={inputRef}
              type="text"
              className="answer-input"
              placeholder="digite um jogador do Náutico..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={48}
            />

            <button type="submit" className="dive-btn">
              MERGULHAR
            </button>
          </form>
        </footer>
      )}

      {/* Modal de Regras / Faixas de Profundidade */}
      {showHelp && (
        <div
          className="help-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowHelp(false)}
        >
          <div className="help-modal" onClick={(e) => e.stopPropagation()}>
            <h3>COMO JOGAR O TIMBULHÃO</h3>
            <p>
              São <strong>7 perguntas</strong> sobre atletas que vestiram a camisa do{' '}
              <strong>Clube Náutico Capibaribe</strong>. Você tem{' '}
              <strong>{QUESTION_TIME_SECONDS} segundos</strong> por pergunta e não pode
              repetir o mesmo jogador na rodada!
            </p>
            <p>
              Não precisa usar acentos e apelidos famosos funcionam. Quanto{' '}
              <strong>mais rara e menos óbvia</strong> for sua resposta correta, mais
              fundo o Timbu mergulha:
            </p>
            <ul className="tier-legend">
              <li>
                <span>💎 1.000m</span> <strong>1 em um TIMBULHÃO!</strong> (Joia rara)
              </li>
              <li>
                <span>🔥 850m</span> <strong>Raiz do Capibaribe</strong> (Muito raro)
              </li>
              <li>
                <span>🔴 650m</span> <strong>Memória Alvirrubra</strong> (Pouco lembrado)
              </li>
              <li>
                <span>⚪ 350m</span> <strong>Titular dos Aflitos</strong> (Bom nome)
              </li>
              <li>
                <span>⚠️ 150m</span> <strong>Armadilha Alvirrubra</strong> (Fuga manjada)
              </li>
              <li>
                <span>🛟 100m</span> <strong>Óbvio da Torcida</strong> (Todo mundo chuta)
              </li>
              <li>
                <span>❌ 0m</span> <strong>Fora dos Aflitos</strong> (Erro ou tempo)
              </li>
            </ul>
            <button
              type="button"
              className="dive-btn"
              onClick={() => setShowHelp(false)}
            >
              BORA PRO JOGO!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
