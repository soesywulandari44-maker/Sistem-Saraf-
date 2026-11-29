import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, ArrowRight, Zap, Brain } from 'lucide-react';
import { MOVEMENT_PATHWAYS } from '../data/nervousSystemData';

export const ReflexPathway: React.FC = () => {
  const [mode, setMode] = useState<'sadar' | 'refleks'>('sadar');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const pathway = MOVEMENT_PATHWAYS[mode];
  const currentStep = pathway.steps[activeStepIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= pathway.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPlaying, pathway.steps.length]);

  const handleModeChange = (nextMode: 'sadar' | 'refleks') => {
    setMode(nextMode);
    setActiveStepIndex(0);
    setIsPlaying(false);
  };

  const handlePlayToggle = () => {
    if (!isPlaying && activeStepIndex >= pathway.steps.length - 1) {
      setActiveStepIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStepIndex(0);
  };

  return (
    <div className="space-y-8">
      {/* Mode Selector + Playback Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Diagram Alur Impuls: Gerak Sadar vs Gerak Refleks
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Telusuri perjalanan impuls saraf langkah demi langkah dari reseptor hingga otot efektor.
            </p>
          </div>

          {/* Segmented Mode Switch */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => handleModeChange('sadar')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                mode === 'sadar'
                  ? 'bg-[#0984E3] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Brain className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Gerak Sadar</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('refleks')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                mode === 'refleks'
                  ? 'bg-[#6C5CE7] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Gerak Refleks</span>
            </button>
          </div>
        </div>

        {/* Scenario Banner */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8F9FA] border border-slate-200 rounded-xl p-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-500">
              Pusat Kendali: <span className="text-slate-900">{pathway.controlCenter}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{pathway.speedNote}</span>
            </div>
            <p className="text-sm font-bold text-slate-800">{pathway.scenario}</p>
          </div>
        </div>

        {/* Interactive Step-by-Step Flow Nodes */}
        <div className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
            {pathway.steps.map((step, idx) => {
              const isCurrent = idx === activeStepIndex;
              const isPassed = idx < activeStepIndex;
              return (
                <div key={step.stepNumber} className="flex items-stretch gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStepIndex(idx);
                    }}
                    className={`w-full text-left rounded-xl p-4 border transition-all cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7] ${
                      isCurrent
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md -translate-y-0.5'
                        : isPassed
                          ? 'bg-[#00CEC9]/10 border-[#00CEC9]/40 text-slate-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono-num text-xs font-bold px-2 py-0.5 rounded-md ${
                          isCurrent
                            ? 'bg-[#FDCB6E] text-slate-900'
                            : isPassed
                              ? 'bg-[#00CEC9] text-slate-900'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        0{step.stepNumber}
                      </span>
                      {idx < pathway.steps.length - 1 && (
                        <ArrowRight
                          className={`w-4 h-4 md:hidden ${isCurrent ? 'text-[#FDCB6E]' : 'text-slate-400'}`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold leading-snug">
                        {step.nodeShort}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          isCurrent ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {step.role}
                      </div>
                    </div>
                  </button>
                  {idx < pathway.steps.length - 1 && (
                    <div className="hidden md:flex items-center justify-center shrink-0">
                      <ArrowRight
                        className={`w-4 h-4 transition-colors ${
                          idx < activeStepIndex ? 'text-[#00CEC9]' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail Card & Controls */}
        <div className="mt-6 bg-[#F8F9FA] border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-[#6C5CE7]">
              Langkah {currentStep.stepNumber} dari {pathway.steps.length} · {currentStep.role}
            </div>
            <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {currentStep.nodeTitle}
            </h4>
            <p className="text-[15px] text-slate-700 leading-relaxed">{currentStep.detail}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStepIndex((prev) => Math.max(0, prev - 1));
              }}
              disabled={activeStepIndex === 0}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStepIndex((prev) => Math.min(pathway.steps.length - 1, prev + 1));
              }}
              disabled={activeStepIndex === pathway.steps.length - 1}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#6C5CE7] text-white hover:bg-[#5B4BD6] cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Jeda' : 'Putar Otomatis'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Ulangi langkah dari awal"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100">
          <h4 className="font-display text-base font-bold text-slate-900">
            Tabel Ringkas Perbandingan Gerak Sadar dan Gerak Refleks
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8F9FA] text-slate-600 text-xs font-bold">
              <tr>
                <th className="py-3 px-6 border-b border-slate-200">Aspek Pembeda</th>
                <th className="py-3 px-6 border-b border-slate-200 text-[#0984E3]">Gerak Sadar</th>
                <th className="py-3 px-6 border-b border-slate-200 text-[#6C5CE7]">Gerak Refleks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3.5 px-6 font-bold text-slate-900">Pusat Pengendali</td>
                <td className="py-3.5 px-6">Otak Besar (Serebrum)</td>
                <td className="py-3.5 px-6">Sumsum Tulang Belakang (atau Batang Otak untuk refleks pupil)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-bold text-slate-900">Kesadaran</td>
                <td className="py-3.5 px-6">Disadari dan direncanakan</td>
                <td className="py-3.5 px-6">Spontan dan tidak disadari sebelumnya</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-bold text-slate-900">Kecepatan Respons</td>
                <td className="py-3.5 px-6">Lebih lambat karena banyak sinapsis di otak</td>
                <td className="py-3.5 px-6">Sangat cepat (jalur pintas lengkung refleks)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-bold text-slate-900">Contoh Sehari-hari</td>
                <td className="py-3.5 px-6">Menulis, menendang bola, mengangkat gelas</td>
                <td className="py-3.5 px-6">Menarik tangan dari benda panas, mengedipkan mata saat ada debu</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
