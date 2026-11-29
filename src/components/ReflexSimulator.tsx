import React, { useState, useRef, useEffect } from 'react';
import { Timer, Zap, AlertTriangle, RotateCcw, MousePointerClick, CheckCircle2 } from 'lucide-react';

type SimState = 'IDLE' | 'WAITING' | 'READY' | 'TOO_EARLY' | 'RESULT';

interface ReflexSimulatorProps {
  onTrialCompleted?: (bestMs: number) => void;
}

export const ReflexSimulator: React.FC<ReflexSimulatorProps> = ({ onTrialCompleted }) => {
  const [simState, setSimState] = useState<SimState>('IDLE');
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);

  const timeoutRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const clearPendingTimeout = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const startTest = () => {
    clearPendingTimeout();
    setSimState('WAITING');
    const delayMs = 1500 + Math.floor(Math.random() * 3000); // 1.5s - 4.5s random delay
    timeoutRef.current = window.setTimeout(() => {
      startTimeRef.current = performance.now();
      setSimState('READY');
    }, delayMs);
  };

  const handlePadClick = () => {
    if (simState === 'IDLE' || simState === 'RESULT' || simState === 'TOO_EARLY') {
      startTest();
      return;
    }

    if (simState === 'WAITING') {
      clearPendingTimeout();
      setSimState('TOO_EARLY');
      return;
    }

    if (simState === 'READY') {
      const elapsed = Math.round(performance.now() - startTimeRef.current);
      setReactionMs(elapsed);
      setSimState('RESULT');
      setHistory((prev) => {
        const updated = [elapsed, ...prev].slice(0, 8);
        const best = Math.min(...updated);
        onTrialCompleted?.(best);
        return updated;
      });
    }
  };

  const handleResetStats = () => {
    clearPendingTimeout();
    setHistory([]);
    setReactionMs(null);
    setSimState('IDLE');
  };

  const getCategory = (ms: number) => {
    if (ms < 200) {
      return {
        label: 'Sangat Cepat (Atletis)',
        color: '#059669',
        note: 'Koordinasi retina, korteks motorik, dan saraf motorik jarimu bekerja sangat prima!',
      };
    }
    if (ms <= 300) {
      return {
        label: 'Cepat & Normal',
        color: '#0984E3',
        note: 'Kecepatan reaksi visual manusia rata-rata berkisar 200–300 ms. Hantaran sinapsismu berjalan optimal.',
      };
    }
    if (ms <= 420) {
      return {
        label: 'Cukup Baik',
        color: '#6C5CE7',
        note: 'Otak membutuhkan waktu sedikit lebih lama untuk memproses rangsangan cahaya menjadi perintah gerak.',
      };
    }
    return {
      label: 'Perlu Fokus Lagi',
      color: '#D97706',
      note: 'Kelelahan atau kurang konsentrasi dapat memperlambat pemrosesan sinyal di lobus frontalis otak besar.',
    };
  };

  const bestTime = history.length > 0 ? Math.min(...history) : null;
  const avgTime =
    history.length > 0 ? Math.round(history.reduce((a, b) => a + b, 0) / history.length) : null;

  const padAppearance: Record<
    SimState,
    { bg: string; text: string; border: string; icon: React.ReactNode; title: string; subtitle: string }
  > = {
    IDLE: {
      bg: 'bg-[#6C5CE7]',
      text: 'text-white',
      border: 'border-[#5B4BD6]',
      icon: <MousePointerClick className="w-12 h-12 mb-3" aria-hidden="true" />,
      title: 'Klik Area Ini untuk Mulai',
      subtitle: 'Tunggu sampai kotak berubah warna menjadi Tosca, lalu klik secepat mungkin.',
    },
    WAITING: {
      bg: 'bg-[#FDCB6E]',
      text: 'text-slate-900',
      border: 'border-[#E6B24C]',
      icon: <Timer className="w-12 h-12 mb-3" aria-hidden="true" />,
      title: 'Bersiap... Tunggu Warna Tosca!',
      subtitle: 'Jangan klik sekarang. Mata sedang menunggu perubahan sinyal visual.',
    },
    TOO_EARLY: {
      bg: 'bg-[#DC2626]',
      text: 'text-white',
      border: 'border-[#B91C1C]',
      icon: <AlertTriangle className="w-12 h-12 mb-3" aria-hidden="true" />,
      title: 'Terlalu Cepat!',
      subtitle: 'Impuls motorik terkirim sebelum rangsangan muncul. Klik untuk mencoba lagi.',
    },
    READY: {
      bg: 'bg-[#00CEC9]',
      text: 'text-slate-900',
      border: 'border-[#00B2AE]',
      icon: <Zap className="w-12 h-12 mb-3" aria-hidden="true" />,
      title: 'KLIK SEKARANG!',
      subtitle: 'Kirim impuls motorik ke jari secepat mungkin!',
    },
    RESULT: {
      bg: 'bg-[#0984E3]',
      text: 'text-white',
      border: 'border-[#076EC0]',
      icon: <CheckCircle2 className="w-12 h-12 mb-3" aria-hidden="true" />,
      title: `${reactionMs ?? 0} milidetik`,
      subtitle: 'Klik area ini lagi untuk menguji ulang kecepatan reaksimu.',
    },
  };

  const currentPad = padAppearance[simState];
  const resultInfo = reactionMs !== null ? getCategory(reactionMs) : null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left/Top Reaction Pad (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <button
            type="button"
            onClick={handlePadClick}
            className={`w-full min-h-[320px] sm:min-h-[360px] rounded-2xl border-2 p-8 flex flex-col items-center justify-center text-center transition-colors duration-150 cursor-pointer select-none shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${currentPad.bg} ${currentPad.text} ${currentPad.border}`}
          >
            {currentPad.icon}
            <span className="font-display text-3xl sm:text-4xl font-extrabold font-mono-num tracking-tight">
              {currentPad.title}
            </span>
            <span className="mt-3 text-sm sm:text-base font-semibold max-w-md opacity-90">
              {currentPad.subtitle}
            </span>
          </button>

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-bold text-slate-500">Percobaan Terakhir</div>
              <div className="font-display font-mono-num text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                {reactionMs !== null ? `${reactionMs} ms` : '—'}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-bold text-slate-500">Waktu Tercepat</div>
              <div className="font-display font-mono-num text-xl sm:text-2xl font-bold text-[#059669] mt-1">
                {bestTime !== null ? `${bestTime} ms` : '—'}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-bold text-slate-500">Rata-rata</div>
              <div className="font-display font-mono-num text-xl sm:text-2xl font-bold text-[#0984E3] mt-1">
                {avgTime !== null ? `${avgTime} ms` : '—'}
              </div>
            </div>
          </div>
        </div>

        {/* Right Concept & Neural Pathway Analysis (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Analisis Jalur Impuls Saraf
              </h3>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetStats}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {resultInfo && reactionMs !== null ? (
              <div className="mt-4 p-4 rounded-xl bg-[#F8F9FA] border border-slate-200">
                <div className="text-xs font-bold text-slate-500">Kategori Kecepatan Reaksi</div>
                <div
                  className="font-display text-lg font-bold mt-0.5"
                  style={{ color: resultInfo.color }}
                >
                  {resultInfo.label} · <span className="font-mono-num">{reactionMs} ms</span>
                </div>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{resultInfo.note}</p>
              </div>
            ) : (
              <div className="mt-4 p-4 rounded-xl bg-[#F8F9FA] border border-slate-200 text-sm text-slate-600">
                Selesaikan minimal 1 kali uji klik untuk melihat evaluasi kecepatan hantaran impulsmu di sini.
              </div>
            )}

            {/* Step-by-step trace of what happens during the test */}
            <div className="mt-5">
              <h4 className="text-xs font-bold text-slate-500 mb-3">
                Jalur Saraf yang Bekerja Saat Uji Reaksi Visual
              </h4>
              <ol className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-num text-xs font-bold bg-[#6C5CE7]/10 text-[#6C5CE7] px-2 py-0.5 rounded mt-0.5">
                    01
                  </span>
                  <span>
                    <strong className="text-slate-900">Reseptor Retina Mata:</strong> Menangkap perubahan warna dari kuning ke tosca (± 20–40 ms).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-num text-xs font-bold bg-[#0984E3]/10 text-[#0984E3] px-2 py-0.5 rounded mt-0.5">
                    02
                  </span>
                  <span>
                    <strong className="text-slate-900">Saraf Optik → Otak Besar:</strong> Lobus oksipital mengenali warna, lalu lobus frontal memutuskan untuk mengklik.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-num text-xs font-bold bg-[#00CEC9]/15 text-[#007A78] px-2 py-0.5 rounded mt-0.5">
                    03
                  </span>
                  <span>
                    <strong className="text-slate-900">Sumsum Tulang Belakang → Neuron Motorik:</strong> Perintah turun ke otot lengan dan jari tangan.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-num text-xs font-bold bg-[#FDCB6E]/40 text-slate-900 px-2 py-0.5 rounded mt-0.5">
                    04
                  </span>
                  <span>
                    <strong className="text-slate-900">Efektor (Otot Jari):</strong> Berkontraksi menekan tombol mouse atau layar sentuh.
                  </span>
                </li>
              </ol>
            </div>
          </div>

          {/* Recent attempts list */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span className="font-bold">Riwayat Percobaan Terbaru</span>
              <span className="font-mono-num">{history.length} kali</span>
            </div>
            {history.length === 0 ? (
              <p className="text-xs text-slate-400">Belum ada data percobaan.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {history.map((ms, idx) => (
                  <span
                    key={`${ms}-${idx}`}
                    className="font-mono-num text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md"
                  >
                    #{history.length - idx}: {ms} ms
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scientific Note */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <h4 className="font-display text-base font-bold text-slate-900">
          Fakta Penting: Uji Reaksi Layar Termasuk Gerak Sadar Cepat!
        </h4>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
          Meskipun terasa sangat cepat (± 200–300 ms), aktivitas mengklik saat melihat warna berubah tetap dikategorikan sebagai <strong>gerak sadar</strong> karena melibatkan pengambilan keputusan di otak besar. Sebaliknya, <strong>gerak refleks sejati</strong> (seperti menarik tangan dari api atau refleks tendon lutut) hanya memakan waktu sekitar <strong>30–70 ms</strong> karena impuls langsung diproses di sumsum tulang belakang.
        </p>
      </div>
    </div>
  );
};
