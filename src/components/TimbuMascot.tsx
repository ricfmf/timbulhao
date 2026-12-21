import React from 'react';

interface TimbuMascotProps {
  depthMeters: number;
  maxDepth?: number;
  tierId?: string;
  isDiving?: boolean;
}

/**
 * Mascote Timbu em Pixel Art (SVG crispEdges) usando corrente com medalhão CNC,
 * inspirado no mascote com corrente do Ninerillion/Krillion.
 */
export const TimbuMascot: React.FC<TimbuMascotProps> = ({
  depthMeters,
  tierId,
  isDiving = false
}) => {
  const isJackpot = tierId === 'timbulhao' || depthMeters >= 850;

  return (
    <div
      className={`timbu-mascot-wrap ${isDiving ? 'is-diving' : ''} ${
        isJackpot ? 'is-jackpot' : ''
      }`}
      title={`Profundidade acumulada: ${depthMeters}m`}
    >
      <svg
        viewBox="0 0 24 28"
        width="68"
        height="79"
        shapeRendering="crispEdges"
        aria-label="Mascote Timbu Alvirrubro"
      >
        {/* Orelhas arredondadas do Timbu */}
        <rect x="4" y="2" width="3" height="3" fill="#3b2820" />
        <rect x="5" y="3" width="2" height="2" fill="#e8a598" />
        <rect x="15" y="2" width="3" height="3" fill="#3b2820" />
        <rect x="15" y="3" width="2" height="2" fill="#e8a598" />

        {/* Cabeça do Timbu (pelagem clara com listras escuras características) */}
        <rect x="6" y="4" width="10" height="7" fill="#f3ede2" />
        <rect x="5" y="5" width="12" height="5" fill="#f3ede2" />
        {/* Faixa escura central e ao redor dos olhos */}
        <rect x="10" y="4" width="2" height="3" fill="#4a332a" />
        <rect x="6" y="6" width="3" height="3" fill="#4a332a" />
        <rect x="13" y="6" width="3" height="3" fill="#4a332a" />

        {/* Olhos brilhantes */}
        <rect x="7" y="7" width="2" height="2" fill="#140d0b" />
        <rect x="7" y="7" width="1" height="1" fill="#ffffff" />
        <rect x="13" y="7" width="2" height="2" fill="#140d0b" />
        <rect x="13" y="7" width="1" height="1" fill="#ffffff" />

        {/* Focinho rosado pontudo de Timbu */}
        <rect x="8" y="9" width="6" height="3" fill="#f7dfd4" />
        <rect x="10" y="10" width="2" height="2" fill="#d96b78" />
        {/* Bigodinhos pixelados */}
        <rect x="3" y="9" width="2" height="1" fill="#d8cfc2" />
        <rect x="17" y="9" width="2" height="1" fill="#d8cfc2" />

        {/* Camisa Alvirrubra listrada do Náutico */}
        <rect x="6" y="12" width="10" height="7" fill="#ffffff" />
        <rect x="6" y="12" width="2" height="7" fill="#c8102e" />
        <rect x="10" y="12" width="2" height="7" fill="#c8102e" />
        <rect x="14" y="12" width="2" height="7" fill="#c8102e" />

        {/* Braços */}
        <rect x="4" y="13" width="2" height="4" fill="#5c4033" />
        <rect x="16" y="13" width="2" height="4" fill="#5c4033" />

        {/* Rabo comprido clássico do Timbu curvado */}
        <rect x="16" y="17" width="3" height="2" fill="#e8a598" />
        <rect x="18" y="15" width="2" height="3" fill="#d98c7e" />
        <rect x="19" y="13" width="2" height="3" fill="#e8a598" />

        {/* Calção branco e patinhas */}
        <rect x="7" y="19" width="8" height="2" fill="#f5f5f5" />
        <rect x="7" y="21" width="3" height="2" fill="#4a332a" />
        <rect x="12" y="21" width="3" height="2" fill="#4a332a" />

        {/* Corrente prateada/dourada + Medalhão do Náutico (estilo Ninerillion!) */}
        <rect x="8" y="12" width="1" height="3" fill="#d9e2ec" />
        <rect x="13" y="12" width="1" height="3" fill="#d9e2ec" />
        <rect x="9" y="15" width="1" height="2" fill="#bcccdc" />
        <rect x="12" y="15" width="1" height="2" fill="#bcccdc" />

        {/* Medalhão escudo CNC pendurado */}
        <rect x="8" y="23" width="6" height="4" fill="#c8102e" />
        <rect x="9" y="22" width="4" height="1" fill="#f4d06f" />
        <rect x="9" y="24" width="4" height="2" fill="#ffffff" />
        <rect x="10" y="24" width="2" height="2" fill="#c8102e" />
      </svg>
      <div className="timbu-depth-pill">{depthMeters}m</div>
    </div>
  );
};
