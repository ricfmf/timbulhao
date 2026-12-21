import React from 'react';

interface TimbuMascotProps {
  depthMeters: number;
  lastGainMeters?: number;
  tierId?: string;
  isDiving?: boolean;
  isMiss?: boolean;
  compact?: boolean;
}

/**
 * Mascote Timbu Mergulhador em Pixel Art (SVG 28x32 crispEdges):
 * - Usa máscara/óculos de mergulho (na testa quando está em 0m, nos olhos quando está debaixo d'água!)
 * - Veste a camisa listrada alvirrubra do Náutico + corrente com medalhão CNC
 * - Solta bolhas de ar pixeladas e espirra água ao afundar!
 */
export const TimbuMascot: React.FC<TimbuMascotProps> = ({
  depthMeters,
  lastGainMeters = 0,
  tierId,
  isDiving = false,
  isMiss = false,
  compact = false
}) => {
  const isUnderwater = depthMeters > 0;
  const isJackpot = tierId === 'timbulhao' || lastGainMeters >= 850;
  const svgW = compact ? 52 : 76;
  const svgH = compact ? 60 : 87;

  return (
    <div
      className={[
        'timbu-mascot-wrap',
        isDiving ? 'is-diving' : '',
        isMiss ? 'is-miss' : '',
        isJackpot ? 'is-jackpot' : '',
        isUnderwater ? 'is-underwater' : '',
        compact ? 'is-compact' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      title={`Profundidade acumulada: ${depthMeters}m`}
    >
      {/* Popup flutuante de metros ganhos no mergulho */}
      {isDiving && lastGainMeters > 0 && (
        <div className="dive-gain-popup">+{lastGainMeters}m!</div>
      )}
      {isMiss && <div className="dive-miss-popup">0m ✕</div>}

      {/* Gotas de splash + trilha de bolhas subindo do Timbu */}
      {isDiving && (
        <div className="mascot-splash-burst" aria-hidden="true">
          <span className="splash-drop d1" />
          <span className="splash-drop d2" />
          <span className="splash-drop d3" />
          <span className="splash-drop d4" />
          <span className="splash-bubble b1" />
          <span className="splash-bubble b2" />
          <span className="splash-bubble b3" />
          <span className="splash-bubble b4" />
          <span className="splash-bubble b5" />
        </div>
      )}

      {/* Bolhinhas contínuas de respiração quando já está submerso */}
      {isUnderwater && (
        <div className="idle-bubbles" aria-hidden="true">
          <span className="idle-b ib1" />
          <span className="idle-b ib2" />
          <span className="idle-b ib3" />
        </div>
      )}

      <svg
        viewBox="0 0 28 32"
        width={svgW}
        height={svgH}
        shapeRendering="crispEdges"
        aria-label="Mascote Timbu Mergulhador Alvirrubro"
      >
        {/* Snorkel lateral alvirrubro */}
        <rect x="20" y="3" width="2" height="7" fill="#c8102e" />
        <rect x="20" y="2" width="2" height="1" fill="#ffd166" />
        <rect x="18" y="9" width="3" height="2" fill="#c8102e" />

        {/* Orelhas arredondadas do Timbu */}
        <rect x="5" y="3" width="3" height="3" fill="#3b2820" />
        <rect x="6" y="4" width="2" height="2" fill="#e8a598" />
        <rect x="16" y="3" width="3" height="3" fill="#3b2820" />
        <rect x="16" y="4" width="2" height="2" fill="#e8a598" />

        {/* Cabeça do Timbu */}
        <rect x="7" y="5" width="10" height="8" fill="#f3ede2" />
        <rect x="6" y="6" width="12" height="6" fill="#f3ede2" />
        {/* Listras escuras típicas do Timbu */}
        <rect x="11" y="5" width="2" height="3" fill="#4a332a" />
        <rect x="7" y="7" width="3" height="3" fill="#4a332a" />
        <rect x="14" y="7" width="3" height="3" fill="#4a332a" />

        {!isUnderwater ? (
          <>
            {/* Óculos de mergulho levantados na testa (em 0m na superfície) */}
            <rect x="7" y="4" width="10" height="2" fill="#c8102e" />
            <rect x="8" y="4" width="3" height="2" fill="#63f5ff" />
            <rect x="13" y="4" width="3" height="2" fill="#63f5ff" />
            {/* Olhos normais (ou X_X em erro) */}
            <rect x="8" y="8" width="2" height="2" fill="#140d0b" />
            <rect x="8" y="8" width="1" height="1" fill="#ffffff" />
            <rect x="14" y="8" width="2" height="2" fill="#140d0b" />
            <rect x="14" y="8" width="1" height="1" fill="#ffffff" />
          </>
        ) : (
          <>
            {/* Máscara de mergulho ciano brilhante nos olhos quando está submerso! */}
            <rect x="6" y="7" width="12" height="4" fill="#c8102e" />
            <rect x="7" y="8" width="4" height="2" fill="#72efdd" />
            <rect x="8" y="8" width="1" height="1" fill="#ffffff" />
            <rect x="13" y="8" width="4" height="2" fill="#72efdd" />
            <rect x="14" y="8" width="1" height="1" fill="#ffffff" />
          </>
        )}

        {/* Focinho rosado e bigodinhos */}
        <rect x="9" y="11" width="6" height="3" fill="#f7dfd4" />
        <rect x="11" y="12" width="2" height="2" fill="#d96b78" />
        <rect x="4" y="11" width="2" height="1" fill="#d8cfc2" />
        <rect x="18" y="11" width="2" height="1" fill="#d8cfc2" />

        {/* Camisa Alvirrubra listrada do Clube Náutico Capibaribe */}
        <rect x="7" y="14" width="10" height="8" fill="#ffffff" />
        <rect x="7" y="14" width="2" height="8" fill="#c8102e" />
        <rect x="11" y="14" width="2" height="8" fill="#c8102e" />
        <rect x="15" y="14" width="2" height="8" fill="#c8102e" />

        {/* Bracinhos nadando */}
        <rect
          x="4"
          y={isDiving ? '13' : '15'}
          width="3"
          height="3"
          fill="#5c4033"
        />
        <rect
          x="17"
          y={isDiving ? '13' : '15'}
          width="3"
          height="3"
          fill="#5c4033"
        />

        {/* Rabo comprido rosado clássico do Timbu */}
        <rect x="17" y="19" width="3" height="2" fill="#e8a598" />
        <rect x="20" y="17" width="2" height="3" fill="#d98c7e" />
        <rect x="21" y="15" width="2" height="3" fill="#e8a598" />

        {/* Calção branco + pés de pato vermelhos de mergulhador! */}
        <rect x="8" y="22" width="8" height="2" fill="#f5f5f5" />
        <rect x="6" y="24" width="4" height="2" fill="#c8102e" />
        <rect x="14" y="24" width="4" height="2" fill="#c8102e" />

        {/* Corrente + Medalhão Escudo CNC */}
        <rect x="9" y="14" width="1" height="3" fill="#f4d06f" />
        <rect x="14" y="14" width="1" height="3" fill="#f4d06f" />
        <rect x="10" y="17" width="1" height="2" fill="#e0b84c" />
        <rect x="13" y="17" width="1" height="2" fill="#e0b84c" />

        <rect x="9" y="26" width="6" height="5" fill="#c8102e" />
        <rect x="10" y="25" width="4" height="1" fill="#f4d06f" />
        <rect x="10" y="27" width="4" height="3" fill="#ffffff" />
        <rect x="11" y="27" width="2" height="3" fill="#c8102e" />
      </svg>

      {!compact && <div className="timbu-depth-pill">{depthMeters}m</div>}
    </div>
  );
};
