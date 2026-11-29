import React, { useState } from 'react';
import { RotateCw, Brain, Activity, Flame, Leaf } from 'lucide-react';
import {
  CENTRAL_NERVOUS_CARDS,
  PERIPHERAL_NERVOUS_CARDS,
  AUTONOMIC_EFFECTS,
  FlipCardData,
} from '../data/nervousSystemData';

interface FlipCardProps {
  card: FlipCardData;
  isFlipped: boolean;
  onToggle: () => void;
}

const FlipCardItem: React.FC<FlipCardProps> = ({ card, isFlipped, onToggle }) => {
  const frontTextClass = card.darkTextOnAccent ? 'text-slate-900' : 'text-white';
  const frontSubClass = card.darkTextOnAccent ? 'text-slate-800/80' : 'text-white/85';

  return (
    <div className="perspective-1000 h-[310px] w-full">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        aria-label={`${card.title} (${card.subtitle}). Klik untuk membalik kartu.`}
        className={`relative w-full h-full text-left transition-transform duration-500 transform-style-3d cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7] ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Side */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl p-6 flex flex-col justify-between shadow-sm border border-black/5"
          style={{ backgroundColor: card.accentHex }}
        >
          <div>
            <div className={`text-xs font-bold ${frontSubClass} flex items-center justify-between`}>
              <span>{card.category === 'pusat' ? 'Sistem Saraf Pusat' : 'Sistem Saraf Tepi'}</span>
              <span className="inline-flex items-center gap-1">
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Balik Kartu</span>
              </span>
            </div>
            <h4 className={`font-display text-2xl font-bold mt-4 ${frontTextClass}`}>
              {card.title}
            </h4>
            <p className={`text-sm font-bold mt-0.5 ${frontSubClass}`}>{card.subtitle}</p>
          </div>

          <div>
            <p className={`text-[15px] font-semibold leading-relaxed ${frontTextClass}`}>
              {card.summary}
            </p>
            <div className={`mt-4 pt-3 border-t ${card.darkTextOnAccent ? 'border-slate-900/15' : 'border-white/20'} text-xs font-bold ${frontSubClass}`}>
              Klik kartu untuk melihat fungsi detail & contohnya →
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
              <div>
                <h4 className="font-display text-base font-bold text-slate-900">{card.title}</h4>
                <p className="text-xs font-semibold text-slate-500">{card.subtitle}</p>
              </div>
              <span className="text-xs font-bold text-[#6C5CE7] inline-flex items-center gap-1 shrink-0">
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tutup</span>
              </span>
            </div>

            <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-slate-700 leading-snug">
              {card.functions.map((fn, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: card.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F8F9FA] border border-slate-200/80 rounded-xl p-3 text-xs text-slate-700">
            <span className="font-bold text-slate-900">Contoh nyata: </span>
            {card.example}
          </div>
        </div>
      </button>
    </div>
  );
};

export const FlipCardsSection: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [autonomicMode, setAutonomicMode] = useState<'simpatik' | 'parasimpatik'>('simpatik');

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const flipAllInGroup = (cards: FlipCardData[], targetState: boolean) => {
    setFlippedIds((prev) => {
      const next = { ...prev };
      cards.forEach((c) => {
        next[c.id] = targetState;
      });
      return next;
    });
  };

  return (
    <div className="space-y-10">
      {/* Bagian 1: Sistem Saraf Pusat */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#6C5CE7] mb-1">
              <Brain className="w-4 h-4" aria-hidden="true" />
              <span>Bagian A · Pusat Komando Tubuh</span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Sistem Saraf Pusat (Otak & Sumsum Tulang Belakang)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Klik setiap kartu berwarna untuk membalik dan mempelajari fungsi spesifik masing-masing bagian.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => flipAllInGroup(CENTRAL_NERVOUS_CARDS, true)}
              className="px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              Buka Semua
            </button>
            <button
              type="button"
              onClick={() => flipAllInGroup(CENTRAL_NERVOUS_CARDS, false)}
              className="px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              Tutup Semua
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CENTRAL_NERVOUS_CARDS.map((card) => (
            <FlipCardItem
              key={card.id}
              card={card}
              isFlipped={!!flippedIds[card.id]}
              onToggle={() => toggleFlip(card.id)}
            />
          ))}
        </div>
      </section>

      {/* Bagian 2: Sistem Saraf Tepi */}
      <section className="pt-6 border-t border-slate-200">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#0984E3] mb-1">
              <Activity className="w-4 h-4" aria-hidden="true" />
              <span>Bagian B · Jaringan Penghubung ke Organ</span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Sistem Saraf Tepi: Saraf Sadar (Somatik) vs Tak Sadar (Otonom)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Saraf otonom terbagi menjadi Simpatik dan Parasimpatik yang bekerja secara antagonis (berlawanan).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PERIPHERAL_NERVOUS_CARDS.map((card) => (
            <FlipCardItem
              key={card.id}
              card={card}
              isFlipped={!!flippedIds[card.id]}
              onToggle={() => toggleFlip(card.id)}
            />
          ))}
        </div>
      </section>

      {/* Interactive Antagonistic Organ Switcher */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h4 className="font-display text-lg font-bold text-slate-900">
              Simulasi Perbandingan Kerja Saraf Otonom pada Organ
            </h4>
            <p className="text-sm text-slate-600">
              Pilih kondisi tubuh untuk melihat bagaimana saraf simpatik dan parasimpatik mengatur organ secara berlawanan.
            </p>
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setAutonomicMode('simpatik')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                autonomicMode === 'simpatik'
                  ? 'bg-[#6C5CE7] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mode Simpatik (Siaga)</span>
            </button>
            <button
              type="button"
              onClick={() => setAutonomicMode('parasimpatik')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                autonomicMode === 'parasimpatik'
                  ? 'bg-[#00CEC9] text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mode Parasimpatik (Santai)</span>
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {AUTONOMIC_EFFECTS.map((item) => {
            const isSymp = autonomicMode === 'simpatik';
            return (
              <div
                key={item.organ}
                className={`rounded-xl p-4 border transition-colors ${
                  isSymp
                    ? 'bg-[#6C5CE7]/5 border-[#6C5CE7]/25'
                    : 'bg-[#00CEC9]/10 border-[#00CEC9]/35'
                }`}
              >
                <div className="text-xs font-bold text-slate-500 mb-1">{item.organ}</div>
                <div className="font-display text-sm font-bold text-slate-900">
                  {isSymp ? item.simpatik : item.parasimpatik}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
