import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  BookOpen,
  Zap,
  ClipboardCheck,
  Download,
  ArrowRight,
  Target,
  Activity,
  Award,
  Layers,
  GitBranch,
  Cpu,
} from 'lucide-react';
import { NeuronDiagram } from './components/NeuronDiagram';
import { FlipCardsSection } from './components/FlipCardsSection';
import { ReflexPathway } from './components/ReflexPathway';
import { ReflexSimulator } from './components/ReflexSimulator';
import { QuizSection } from './components/QuizSection';
import { BacksoundPlayer } from './components/BacksoundPlayer';

type MainTab = 'beranda' | 'materi' | 'simulasi' | 'kuis';
type MateriSubTab = 'neuron' | 'saraf-pusat-tepi' | 'gerak-refleks';

interface LearningProgress {
  visitedSubtopics: string[];
  bestReactionMs: number | null;
  bestQuizScore: number | null;
  bestBadge: string | null;
}

const DEFAULT_PROGRESS: LearningProgress = {
  visitedSubtopics: ['neuron'],
  bestReactionMs: null,
  bestQuizScore: null,
  bestBadge: null,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('beranda');
  const [materiSubTab, setMateriSubTab] = useState<MateriSubTab>('neuron');
  const [musicStartSignal, setMusicStartSignal] = useState<number>(0);
  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const saved = localStorage.getItem('neurolab_progress_v1');
      return saved ? (JSON.parse(saved) as LearningProgress) : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('neurolab_progress_v1', JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const navigateTab = (tab: MainTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubTab = (sub: MateriSubTab) => {
    setMateriSubTab(sub);
    setProgress((prev) => {
      if (prev.visitedSubtopics.includes(sub)) return prev;
      return { ...prev, visitedSubtopics: [...prev.visitedSubtopics, sub] };
    });
  };

  const handleTrialCompleted = (bestMs: number) => {
    setProgress((prev) => ({
      ...prev,
      bestReactionMs: prev.bestReactionMs === null ? bestMs : Math.min(prev.bestReactionMs, bestMs),
    }));
  };

  const handleQuizComplete = (score: number, badgeTitle: string) => {
    setProgress((prev) => {
      const isHigher = prev.bestQuizScore === null || score >= prev.bestQuizScore;
      return {
        ...prev,
        bestQuizScore: isHigher ? score : prev.bestQuizScore,
        bestBadge: isHigher ? badgeTitle : prev.bestBadge,
      };
    });
  };

  const navItems: { id: MainTab; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'materi', label: 'Materi' },
    { id: 'simulasi', label: 'Simulasi' },
    { id: 'kuis', label: 'Kuis' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      {/* Top Bar Contract: 3 Zones (Brand — 4 single-line nav links — 1 primary action) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => navigateTab('beranda')}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
          >
            NeuroLab
          </button>

          {/* Zone 2: 4 single-line nav links */}
          <nav className="flex items-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTab(item.id)}
                  className={`relative py-2 text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7] ${
                    isActive ? 'text-[#6C5CE7]' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6C5CE7] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0 hidden sm:block">
            <a
              href="/sistem-saraf-manusia.html"
              download="sistem-saraf-pada-manusia.html"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-[#6C5CE7] text-white hover:bg-[#5B4BD6] transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Unduh 1-File HTML</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <AnimatePresence mode="wait">
          {activeTab === 'beranda' && (
            <motion.div
              key="beranda"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10"
            >
              {/* Hero 2-Column Split */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="text-xs font-bold text-[#6C5CE7]">
                      Biologi SMP &amp; SMA · Media Pembelajaran Interaktif
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mt-3 text-balance">
                      Sistem Saraf pada Manusia
                    </h1>
                    <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                      Pelajari bagaimana miliaran sel saraf menghantarkan impuls listrik secepat kilat untuk mengatur pikiran sadar, koordinasi tubuh, hingga gerak refleks penyelamat nyawa melalui diagram interaktif, kartu flip, simulasi reaksi, dan kuis HOTS.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setMusicStartSignal((s) => s + 1);
                        navigateTab('materi');
                      }}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-base font-bold bg-[#6C5CE7] text-white hover:bg-[#5B4BD6] hover:-translate-y-0.5 transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0"
                    >
                      <span>Mulai Belajar</span>
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTab('simulasi')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold bg-[#00CEC9]/15 text-[#007A78] hover:bg-[#00CEC9]/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Zap className="w-4 h-4" aria-hidden="true" />
                      <span>Coba Uji Refleks</span>
                    </button>
                    <a
                      href="/sistem-saraf-manusia.html"
                      download="sistem-saraf-pada-manusia.html"
                      className="sm:hidden inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-slate-200 whitespace-nowrap shrink-0"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Unduh 1-File HTML</span>
                    </a>
                  </div>
                </div>

                {/* Right Hero Illustration SVG */}
                <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-white relative overflow-hidden">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                    <span>Pusat Koordinasi Tubuh</span>
                    <span>Kecepatan Impuls ~100 m/dtk</span>
                  </div>

                  <div className="my-4 flex items-center justify-center">
                    <svg
                      viewBox="0 0 360 280"
                      className="w-full max-w-[340px] h-auto"
                      role="img"
                      aria-label="Ilustrasi otak, sumsum tulang belakang, dan jaringan saraf"
                    >
                      <defs>
                        <radialGradient id="brainGlow" cx="50%" cy="45%" r="50%">
                          <stop offset="0%" stopColor="#6C5CE7" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <circle cx="180" cy="115" r="110" fill="url(#brainGlow)" />

                      {/* Spinal Cord Column */}
                      <path
                        d="M 180 148 L 180 265"
                        stroke="#00CEC9"
                        strokeWidth="12"
                        strokeLinecap="round"
                      />
                      {[175, 200, 225, 250].map((y) => (
                        <g key={y}>
                          <path
                            d={`M 174 ${y} Q 125 ${y - 6} 76 ${y + 12}`}
                            stroke="#0984E3"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                          />
                          <path
                            d={`M 186 ${y} Q 235 ${y - 6} 284 ${y + 12}`}
                            stroke="#0984E3"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                          />
                          <circle cx="76" cy={y + 12} r="4" fill="#FDCB6E" />
                          <circle cx="284" cy={y + 12} r="4" fill="#FDCB6E" />
                        </g>
                      ))}

                      {/* Brain Cerebrum Silhouette */}
                      <path
                        d="M 118 110 C 110 72, 140 42, 180 42 C 222 42, 252 72, 244 110 C 240 132, 220 144, 198 140 C 188 148, 172 148, 162 140 C 140 144, 122 132, 118 110 Z"
                        fill="#6C5CE7"
                        stroke="#A29BFE"
                        strokeWidth="2.5"
                      />
                      {/* Cerebellum */}
                      <ellipse cx="204" cy="138" rx="22" ry="14" fill="#0984E3" stroke="#74B9FF" strokeWidth="2" />
                      {/* Brain Gyri Lines */}
                      <path
                        d="M 142 82 Q 162 66 180 82 Q 198 66 218 82 M 136 106 Q 158 94 176 108 M 186 108 Q 204 94 224 106"
                        stroke="#E2E8F0"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.7"
                      />
                      {/* Synapse Nodes */}
                      <circle cx="155" cy="78" r="4.5" fill="#FDCB6E" />
                      <circle cx="205" cy="84" r="4.5" fill="#00CEC9" />
                      <circle cx="180" cy="116" r="5" fill="#FDCB6E" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800 text-center">
                    <div>
                      <div className="font-mono-num text-lg font-extrabold text-[#FDCB6E]">86 M</div>
                      <div className="text-[11px] text-slate-400">Neuron di Otak</div>
                    </div>
                    <div>
                      <div className="font-mono-num text-lg font-extrabold text-[#00CEC9]">100 m/s</div>
                      <div className="text-[11px] text-slate-400">Kecepatan Mielin</div>
                    </div>
                    <div>
                      <div className="font-mono-num text-lg font-extrabold text-[#74B9FF]">31 + 12</div>
                      <div className="text-[11px] text-slate-400">Pasang Saraf Tepi</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Learning Objectives (3 Columns) */}
              <section>
                <div className="mb-5">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    Tujuan Pembelajaran
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Setelah mempelajari modul interaktif ini, kamu diharapkan mampu menguasai tiga kompetensi inti berikut.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-[#6C5CE7]/10 text-[#6C5CE7] flex items-center justify-center mb-4">
                        <Cpu className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        01. Struktur &amp; Fungsi Sel Saraf
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Mengidentifikasi peran dendrit, badan sel, akson, selubung mielin, nodus Ranvier, dan sinapsis dalam menghantarkan impuls listrik.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectSubTab('neuron');
                        navigateTab('materi');
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#6C5CE7] hover:underline cursor-pointer"
                    >
                      <span>Buka Diagram Neuron</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-[#0984E3]/10 text-[#0984E3] flex items-center justify-center mb-4">
                        <Layers className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        02. Saraf Pusat &amp; Saraf Tepi
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Membedakan fungsi bagian otak dan sumsum tulang belakang, serta cara kerja antagonis saraf simpatik dan parasimpatik.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectSubTab('saraf-pusat-tepi');
                        navigateTab('materi');
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0984E3] hover:underline cursor-pointer"
                    >
                      <span>Buka Kartu Flip Interaktif</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-[#00CEC9]/15 text-[#007A78] flex items-center justify-center mb-4">
                        <GitBranch className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        03. Gerak Sadar &amp; Gerak Refleks
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Menganalisis perbedaan jalur impuls gerak sadar dan lengkung refleks, serta menguji waktu reaksi melalui simulasi.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectSubTab('gerak-refleks');
                        navigateTab('materi');
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#007A78] hover:underline cursor-pointer"
                    >
                      <span>Buka Alur Impuls</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Progress Strip */}
              <section className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-[#6C5CE7]" aria-hidden="true" />
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Jejak Belajarmu di Sesi Ini
                    </h2>
                  </div>
                  <span className="text-xs text-slate-500">Tersimpan otomatis di browser</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-[#F8F9FA] border border-slate-200/80 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-500">Sub-materi Terbuka</div>
                      <div className="font-display font-mono-num text-xl font-extrabold text-slate-900 mt-0.5">
                        {progress.visitedSubtopics.length} / 3
                      </div>
                    </div>
                    <BookOpen className="w-5 h-5 text-[#6C5CE7]" aria-hidden="true" />
                  </div>
                  <div className="bg-[#F8F9FA] border border-slate-200/80 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-500">Rekor Uji Refleks</div>
                      <div className="font-display font-mono-num text-xl font-extrabold text-slate-900 mt-0.5">
                        {progress.bestReactionMs !== null ? `${progress.bestReactionMs} ms` : 'Belum diuji'}
                      </div>
                    </div>
                    <Activity className="w-5 h-5 text-[#008985]" aria-hidden="true" />
                  </div>
                  <div className="bg-[#F8F9FA] border border-slate-200/80 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-500">Skor Kuis Terbaik</div>
                      <div className="font-display font-mono-num text-xl font-extrabold text-slate-900 mt-0.5">
                        {progress.bestQuizScore !== null
                          ? `${progress.bestQuizScore} (${progress.bestBadge})`
                          : 'Belum dikerjakan'}
                      </div>
                    </div>
                    <Award className="w-5 h-5 text-[#0984E3]" aria-hidden="true" />
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'materi' && (
            <motion.div
              key="materi"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Materi Header + Segmented Sub-Tab Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <div className="text-xs font-bold text-[#6C5CE7]">Peta Konsep &amp; Materi Interaktif</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    Eksplorasi Sistem Saraf Manusia
                  </h2>
                </div>

                <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl">
                  <button
                    type="button"
                    onClick={() => handleSelectSubTab('neuron')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      materiSubTab === 'neuron'
                        ? 'bg-white text-[#6C5CE7] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    1. Sel Saraf (Neuron)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectSubTab('saraf-pusat-tepi')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      materiSubTab === 'saraf-pusat-tepi'
                        ? 'bg-white text-[#0984E3] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    2. Saraf Pusat &amp; Tepi
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectSubTab('gerak-refleks')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      materiSubTab === 'gerak-refleks'
                        ? 'bg-white text-[#007A78] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    3. Gerak Sadar &amp; Refleks
                  </button>
                </div>
              </div>

              {materiSubTab === 'neuron' && <NeuronDiagram />}
              {materiSubTab === 'saraf-pusat-tepi' && <FlipCardsSection />}
              {materiSubTab === 'gerak-refleks' && <ReflexPathway />}
            </motion.div>
          )}

          {activeTab === 'simulasi' && (
            <motion.div
              key="simulasi"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-[#007A78]">Simulasi Mini · Eksplorasi</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    Uji Refleks &amp; Waktu Reaksi Tangan
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Ukur berapa milidetik waktu yang dibutuhkan sistem sarafmu merespons rangsangan warna.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTab('kuis')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#6C5CE7] text-white hover:bg-[#5B4BD6] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Lanjut ke Latihan Soal</span>
                </button>
              </div>

              <ReflexSimulator onTrialCompleted={handleTrialCompleted} />
            </motion.div>
          )}

          {activeTab === 'kuis' && (
            <motion.div
              key="kuis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="pb-5 border-b border-slate-200">
                <div className="text-xs font-bold text-[#6C5CE7]">Evaluasi Pemahaman · 12 Soal (C1–C4 HOTS)</div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Latihan Soal Sistem Saraf Manusia
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Pilih jawaban terbaik untuk setiap pertanyaan. Umpan balik dan pembahasan akan langsung muncul.
                </p>
              </div>

              <QuizSection
                onQuizComplete={handleQuizComplete}
                onGoToMaterials={() => navigateTab('materi')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>NeuroLab · Media Pembelajaran Interaktif Biologi SMP/SMA (Sistem Saraf pada Manusia)</span>
          <a
            href="/sistem-saraf-manusia.html"
            download="sistem-saraf-pada-manusia.html"
            className="font-bold text-[#6C5CE7] hover:underline"
          >
            Unduh versi file HTML mandiri (.html)
          </a>
        </div>
      </footer>

      <BacksoundPlayer externalPlayingSignal={musicStartSignal} />
    </div>
  );
}
