import React, { useState } from 'react';
import { Zap, Play, Pause, Info, Sparkles } from 'lucide-react';
import { NEURON_PARTS, NEURON_TYPES, NeuronPartInfo } from '../data/nervousSystemData';

export const NeuronDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<NeuronPartInfo['id']>('dendrit');
  const [simulatePulse, setSimulatePulse] = useState<boolean>(true);

  const activePart = NEURON_PARTS.find((p) => p.id === selectedId) ?? NEURON_PARTS[0];

  const handleKeyActivate = (e: React.KeyboardEvent, id: NeuronPartInfo['id']) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left/Top Interactive SVG Stage (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Diagram Interaktif Sel Saraf (Neuron)
              </h3>
              <p className="text-sm text-slate-500">
                Klik langsung bagian pada gambar atau pilih tombol komponen di bawah.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSimulatePulse((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7] ${
                simulatePulse
                  ? 'bg-[#00CEC9]/15 text-[#007A78] border border-[#00CEC9]/40'
                  : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
              }`}
            >
              {simulatePulse ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{simulatePulse ? 'Hentikan Impuls' : 'Simulasikan Impuls'}</span>
            </button>
          </div>

          {/* Interactive SVG */}
          <div className="relative bg-[#F8F9FA] border border-slate-200/80 rounded-xl p-3 sm:p-4 overflow-hidden">
            <svg
              viewBox="0 0 820 340"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Diagram interaktif bagian-bagian sel saraf neuron"
            >
              <defs>
                <filter id="glow-active" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#6C5CE7" floodOpacity="0.45" />
                </filter>
                <linearGradient id="axonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0984E3" />
                  <stop offset="100%" stopColor="#00CEC9" />
                </linearGradient>
                <linearGradient id="myelinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFE082" />
                  <stop offset="100%" stopColor="#FDCB6E" />
                </linearGradient>
              </defs>

              {/* Subtle grid background */}
              <pattern id="smallGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
              <rect width="820" height="340" fill="url(#smallGrid)" rx="12" />

              {/* Direction hint */}
              <g transform="translate(26, 26)">
                <text x="0" y="0" fill="#64748B" fontSize="11" fontWeight="700" fontFamily="Nunito, sans-serif">
                  Arah Hantaran Impuls Listrik →
                </text>
              </g>

              {/* 1. DENDRIT (Branches extending left from soma) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Dendrit"
                onClick={() => setSelectedId('dendrit')}
                onKeyDown={(e) => handleKeyActivate(e, 'dendrit')}
                className="cursor-pointer transition-opacity focus:outline-none"
                filter={selectedId === 'dendrit' ? 'url(#glow-active)' : undefined}
              >
                {/* Invisible wider hit area */}
                <circle cx="110" cy="170" r="80" fill="transparent" />
                <g
                  stroke={selectedId === 'dendrit' ? '#6C5CE7' : '#7C6FE6'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  {/* Top branch */}
                  <path d="M 145 148 Q 112 110 85 88 M 112 110 L 118 70 M 85 88 L 54 78 M 85 88 L 68 112" strokeWidth={selectedId === 'dendrit' ? 7 : 5.5} />
                  {/* Upper-mid branch */}
                  <path d="M 134 162 Q 92 146 58 142 M 92 146 L 72 125 M 58 142 L 35 135 M 58 142 L 42 160" strokeWidth={selectedId === 'dendrit' ? 7 : 5.5} />
                  {/* Lower-mid branch */}
                  <path d="M 134 178 Q 92 194 58 202 M 92 194 L 68 214 M 58 202 L 35 196 M 58 202 L 44 224" strokeWidth={selectedId === 'dendrit' ? 7 : 5.5} />
                  {/* Bottom branch */}
                  <path d="M 148 195 Q 114 234 86 258 M 114 234 L 122 272 M 86 258 L 58 268 M 86 258 L 72 238" strokeWidth={selectedId === 'dendrit' ? 7 : 5.5} />
                </g>
                <text x="48" y="54" fill="#6C5CE7" fontSize="12.5" fontWeight="800" fontFamily="Poppins, sans-serif">
                  1. Dendrit
                </text>
              </g>

              {/* 3. AKSON (Core fiber from soma to terminal) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Akson"
                onClick={() => setSelectedId('akson')}
                onKeyDown={(e) => handleKeyActivate(e, 'akson')}
                className="cursor-pointer focus:outline-none"
                filter={selectedId === 'akson' ? 'url(#glow-active)' : undefined}
              >
                <rect x="210" y="152" width="440" height="36" fill="transparent" />
                <path
                  d="M 210 170 L 645 170"
                  stroke={selectedId === 'akson' ? '#00CEC9' : 'url(#axonGrad)'}
                  strokeWidth={selectedId === 'akson' ? 14 : 11}
                  strokeLinecap="round"
                />
                <text x="240" y="120" fill="#008985" fontSize="12.5" fontWeight="800" fontFamily="Poppins, sans-serif">
                  3. Akson (Neurit)
                </text>
                <line x1="275" y1="126" x2="275" y2="164" stroke="#00CEC9" strokeWidth="1.5" strokeDasharray="3 3" />
              </g>

              {/* 2. BADAN SEL (Soma + Nucleus) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Badan Sel"
                onClick={() => setSelectedId('badan_sel')}
                onKeyDown={(e) => handleKeyActivate(e, 'badan_sel')}
                className="cursor-pointer focus:outline-none"
                filter={selectedId === 'badan_sel' ? 'url(#glow-active)' : undefined}
              >
                <path
                  d="M 135 142 C 150 116, 198 118, 224 148 C 238 164, 238 176, 224 192 C 198 222, 150 224, 135 198 C 124 180, 124 160, 135 142 Z"
                  fill={selectedId === 'badan_sel' ? '#74B9FF' : '#0984E3'}
                  stroke={selectedId === 'badan_sel' ? '#1E293B' : '#0666B2'}
                  strokeWidth={selectedId === 'badan_sel' ? 3.5 : 2}
                />
                {/* Nucleus */}
                <circle cx="176" cy="170" r="22" fill="#6C5CE7" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="172" cy="166" r="7" fill="#A29BFE" />
                <text x="142" y="256" fill="#0984E3" fontSize="12.5" fontWeight="800" fontFamily="Poppins, sans-serif">
                  2. Badan Sel
                </text>
                <line x1="176" y1="216" x2="176" y2="242" stroke="#0984E3" strokeWidth="1.5" strokeDasharray="3 3" />
              </g>

              {/* 4. SELUBUNG MIELIN (4 segments wrapping axon) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Selubung Mielin"
                onClick={() => setSelectedId('mielin')}
                onKeyDown={(e) => handleKeyActivate(e, 'mielin')}
                className="cursor-pointer focus:outline-none"
                filter={selectedId === 'mielin' ? 'url(#glow-active)' : undefined}
              >
                {[285, 378, 471, 564].map((xPos, idx) => (
                  <g key={xPos}>
                    <rect
                      x={xPos}
                      y="148"
                      width="72"
                      height="44"
                      rx="18"
                      fill="url(#myelinGrad)"
                      stroke={selectedId === 'mielin' ? '#1E293B' : '#E1A832'}
                      strokeWidth={selectedId === 'mielin' ? 3 : 1.8}
                    />
                    {/* Schwann cell nucleus */}
                    <ellipse cx={xPos + 36} cy="157" rx="7" ry="3.5" fill="#D97706" opacity="0.65" />
                    {idx === 1 && (
                      <>
                        <text x={xPos - 14} y="102" fill="#B45309" fontSize="12.5" fontWeight="800" fontFamily="Poppins, sans-serif">
                          4. Selubung Mielin
                        </text>
                        <line x1={xPos + 36} y1="109" x2={xPos + 36} y2="147" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 3" />
                      </>
                    )}
                  </g>
                ))}
              </g>

              {/* 5. NODUS RANVIER (Gaps between myelin) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Nodus Ranvier"
                onClick={() => setSelectedId('nodus_ranvier')}
                onKeyDown={(e) => handleKeyActivate(e, 'nodus_ranvier')}
                className="cursor-pointer focus:outline-none"
              >
                {[367, 460, 553].map((xGap, idx) => (
                  <g key={xGap}>
                    <rect x={xGap - 10} y="142" width="21" height="56" rx="6" fill="transparent" />
                    <circle
                      cx={xGap}
                      cy="170"
                      r={selectedId === 'nodus_ranvier' ? 9 : 6.5}
                      fill={selectedId === 'nodus_ranvier' ? '#E17055' : '#FFFFFF'}
                      stroke="#E17055"
                      strokeWidth="2.5"
                    />
                    {idx === 1 && (
                      <>
                        <text x={xGap - 45} y="256" fill="#C0392B" fontSize="12.5" fontWeight="800" fontFamily="Poppins, sans-serif">
                          5. Nodus Ranvier
                        </text>
                        <line x1={xGap} y1="181" x2={xGap} y2="242" stroke="#E17055" strokeWidth="1.5" strokeDasharray="3 3" />
                      </>
                    )}
                  </g>
                ))}
              </g>

              {/* 6. SINAPSIS / TERMINAL AKSON */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Sinapsis"
                onClick={() => setSelectedId('sinapsis')}
                onKeyDown={(e) => handleKeyActivate(e, 'sinapsis')}
                className="cursor-pointer focus:outline-none"
                filter={selectedId === 'sinapsis' ? 'url(#glow-active)' : undefined}
              >
                <circle cx="712" cy="170" r="68" fill="transparent" />
                <g
                  stroke={selectedId === 'sinapsis' ? '#6C5CE7' : '#00CEC9'}
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                >
                  <path d="M 645 170 Q 675 135 708 112" />
                  <path d="M 645 170 Q 682 156 720 150" />
                  <path d="M 645 170 Q 682 184 720 190" />
                  <path d="M 645 170 Q 675 205 708 228" />
                </g>
                {/* Synaptic knobs */}
                {[
                  [712, 110],
                  [724, 150],
                  [724, 190],
                  [712, 230],
                ].map(([cx, cy]) => (
                  <g key={`${cx}-${cy}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={selectedId === 'sinapsis' ? 9 : 7}
                      fill="#6C5CE7"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    {/* Neurotransmitter dots */}
                    <circle cx={cx + 14} cy={cy - 4} r="2.5" fill="#FDCB6E" />
                    <circle cx={cx + 18} cy={cy + 3} r="2.5" fill="#00CEC9" />
                    <circle cx={cx + 13} cy={cy + 6} r="2" fill="#6C5CE7" />
                  </g>
                ))}
                {/* Next neuron dendrite ghost */}
                <path
                  d="M 762 96 Q 748 120 755 145 M 768 170 Q 752 170 756 196 M 762 244 Q 746 225 752 204"
                  stroke="#CBD5E1"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <text x="688" y="72" fill="#6C5CE7" fontSize="12.5" fontWeight="800" fontFamily="Poppins, sans-serif">
                  6. Sinapsis
                </text>
                <line x1="712" y1="79" x2="712" y2="100" stroke="#6C5CE7" strokeWidth="1.5" strokeDasharray="3 3" />
              </g>

              {/* Animated Impulse Signal traveling along neuron */}
              {simulatePulse && (
                <path
                  d="M 65 144 Q 125 162 176 170 L 367 170 Q 413 136 460 170 Q 506 136 553 170 L 720 150"
                  fill="none"
                  stroke="#FDCB6E"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  className="animate-impulse-path pointer-events-none"
                />
              )}
            </svg>
          </div>

          {/* Quick-Select Part Buttons (Accessible & Touch-Friendly) */}
          <div className="mt-4 flex flex-wrap gap-2">
            {NEURON_PARTS.map((part, idx) => {
              const isSelected = part.id === selectedId;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedId(part.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7] ${
                    isSelected
                      ? 'bg-[#6C5CE7] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {idx + 1}. {part.name.split(' (')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Concept Detail Panel (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <span
                  className="inline-block w-3 h-3 rounded-sm"
                  style={{ backgroundColor: activePart.color }}
                  aria-hidden="true"
                />
                <span>Struktur Neuron</span>
                <span aria-hidden="true">·</span>
                <span>{activePart.latinName}</span>
              </div>
              <Zap className="w-4 h-4 text-[#6C5CE7]" aria-hidden="true" />
            </div>

            <h4 className="font-display text-2xl font-bold text-slate-900 mt-4">
              {activePart.name}
            </h4>
            <p className="text-sm font-bold text-[#0984E3] mt-1">{activePart.shortRole}</p>

            <p className="text-slate-700 leading-relaxed mt-4 text-[15px]">
              {activePart.description}
            </p>

            <div className="mt-6 space-y-3">
              <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                  <Sparkles className="w-4 h-4 text-[#6C5CE7]" aria-hidden="true" />
                  <span>Analogi Sehari-hari</span>
                </div>
                <p className="text-sm text-slate-700">{activePart.analogy}</p>
              </div>

              <div className="bg-[#00CEC9]/10 border border-[#00CEC9]/30 rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#007A78] mb-1">
                  <Info className="w-4 h-4" aria-hidden="true" />
                  <span>Fakta Biologi</span>
                </div>
                <p className="text-sm text-slate-800">{activePart.keyFact}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Klik bagian lain pada SVG untuk membandingkan fungsi</span>
            <span className="font-mono-num font-bold text-slate-700">
              {NEURON_PARTS.findIndex((p) => p.id === selectedId) + 1} / {NEURON_PARTS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Classification of Neurons by Function */}
      <div>
        <div className="mb-4">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Tiga Jenis Neuron Berdasarkan Arah Hantaran Impuls
          </h3>
          <p className="text-sm text-slate-600">
            Seluruh gerak dan persepsi manusia melibatkan kerja sama tiga kelompok neuron berikut.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {NEURON_TYPES.map((nt) => (
            <div
              key={nt.name}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span className="font-bold" style={{ color: nt.accentColor }}>
                    {nt.alias}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-slate-700">{nt.direction}</span>
                </div>
                <h4 className="font-display text-base font-bold text-slate-900 mb-2">
                  {nt.name}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">{nt.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
