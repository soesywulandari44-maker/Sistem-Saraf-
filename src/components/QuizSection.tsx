import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  RotateCcw,
  ArrowRight,
  BookOpen,
  Compass,
  Zap,
  Sparkles,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/nervousSystemData';

interface QuizSectionProps {
  onQuizComplete?: (score: number, badgeTitle: string) => void;
  onGoToMaterials?: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const QuizSection: React.FC<QuizSectionProps> = ({ onQuizComplete, onGoToMaterials }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const isCurrentCorrect = chosenOption === currentQuestion.correctIndex;

  useEffect(() => {
    if (isFinished) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isFinished]);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const getBadgeInfo = (score: number) => {
    if (score >= 90) {
      return {
        title: 'Master Neurologi',
        subtitle: 'Pemahaman luar biasa dari struktur sel hingga analisis kasus HOTS!',
        accentHex: '#6C5CE7',
        icon: <Award className="w-10 h-10 text-[#6C5CE7]" aria-hidden="true" />,
      };
    }
    if (score >= 75) {
      return {
        title: 'Penjelajah Saraf',
        subtitle: 'Bagus sekali! Kamu sudah menguasai sebagian besar konsep sistem saraf.',
        accentHex: '#00CEC9',
        icon: <Compass className="w-10 h-10 text-[#008985]" aria-hidden="true" />,
      };
    }
    if (score >= 60) {
      return {
        title: 'Pengamat Impuls',
        subtitle: 'Cukup baik! Tinjau kembali materi yang masih keliru agar semakin mantap.',
        accentHex: '#0984E3',
        icon: <Zap className="w-10 h-10 text-[#0984E3]" aria-hidden="true" />,
      };
    }
    return {
      title: 'Calon Neurosaintis',
      subtitle: 'Terus semangat berlatih! Eksplorasi kembali peta konsep lalu ulangi kuis.',
      accentHex: '#D97706',
      icon: <Sparkles className="w-10 h-10 text-[#D97706]" aria-hidden="true" />,
    };
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const correctTotal = QUIZ_QUESTIONS.reduce((acc, q) => {
        return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0);
      const finalScore = Math.round((correctTotal / QUIZ_QUESTIONS.length) * 100);
      const badge = getBadgeInfo(finalScore);
      setIsFinished(true);
      onQuizComplete?.(finalScore, badge.title);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setElapsedSeconds(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
    const finalScore = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
    const badge = getBadgeInfo(finalScore);

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Final Score Hero Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 text-center shadow-sm">
          <div className="w-20 h-20 rounded-2xl bg-[#F8F9FA] border border-slate-200 mx-auto flex items-center justify-center mb-5">
            {badge.icon}
          </div>
          <div className="text-xs font-bold text-slate-500">
            Hasil Evaluasi Kuis Sistem Saraf · Lencana Diraih
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            {badge.title}
          </h3>
          <p className="text-slate-600 mt-2 max-w-lg mx-auto text-[15px]">{badge.subtitle}</p>

          {/* Summary Metrics */}
          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto mt-8">
            <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-bold text-slate-500">Skor Akhir</div>
              <div
                className="font-display font-mono-num text-3xl font-extrabold mt-1"
                style={{ color: badge.accentHex }}
              >
                {finalScore}
              </div>
            </div>
            <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-bold text-slate-500">Jawaban Benar</div>
              <div className="font-display font-mono-num text-3xl font-extrabold text-[#059669] mt-1">
                {correctCount}/{QUIZ_QUESTIONS.length}
              </div>
            </div>
            <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-bold text-slate-500">Waktu</div>
              <div className="font-display font-mono-num text-3xl font-extrabold text-slate-900 mt-1">
                {formatTime(elapsedSeconds)}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-[#6C5CE7] text-white hover:bg-[#5B4BD6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Kuis</span>
            </button>
            {onGoToMaterials && (
              <button
                type="button"
                onClick={onGoToMaterials}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Tinjau Materi</span>
              </button>
            )}
          </div>
        </div>

        {/* Review Summary */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h4 className="font-display text-lg font-bold text-slate-900 mb-4">
            Rekap Jawaban per Soal
          </h4>
          <div className="divide-y divide-slate-100">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const userChoice = selectedAnswers[q.id];
              const correct = userChoice === q.correctIndex;
              return (
                <div key={q.id} className="py-3.5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-500">
                      Soal {idx + 1} · {q.level} · {q.topic}
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{q.question}</p>
                    <p className="text-xs text-slate-600">
                      Kunci Jawaban:{' '}
                      <span className="font-bold text-slate-900">
                        {OPTION_LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                      </span>
                    </p>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-bold shrink-0 ${
                      correct ? 'text-[#059669]' : 'text-[#DC2626]'
                    }`}
                  >
                    {correct ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Salah</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Progress & Timer Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="text-sm font-bold text-slate-900">
            Soal <span className="font-mono-num">{currentIndex + 1}</span> dari{' '}
            <span className="font-mono-num">{QUIZ_QUESTIONS.length}</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-slate-700 font-mono-num">
            <Clock className="w-4 h-4 text-[#6C5CE7]" aria-hidden="true" />
            <span>{formatTime(elapsedSeconds)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#6C5CE7] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        {/* Clean Unboxed Metadata */}
        <div className="text-xs font-bold text-slate-500 mb-3">
          <span className="text-[#6C5CE7]">{currentQuestion.level}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Topik: {currentQuestion.topic}</span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          {currentQuestion.question}
        </h3>

        {/* Options */}
        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((optText, idx) => {
            const isSelected = chosenOption === idx;
            const isCorrectOption = idx === currentQuestion.correctIndex;

            let optionClasses =
              'bg-white border-slate-200 text-slate-800 hover:border-[#6C5CE7] hover:bg-[#6C5CE7]/5';
            let letterClasses = 'bg-slate-100 text-slate-700';

            if (hasAnsweredCurrent) {
              if (isCorrectOption) {
                optionClasses = 'bg-[#059669]/10 border-[#059669] text-slate-900';
                letterClasses = 'bg-[#059669] text-white';
              } else if (isSelected && !isCorrectOption) {
                optionClasses = 'bg-[#DC2626]/10 border-[#DC2626] text-slate-900';
                letterClasses = 'bg-[#DC2626] text-white';
              } else {
                optionClasses = 'bg-slate-50 border-slate-200 text-slate-400';
                letterClasses = 'bg-slate-100 text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                disabled={hasAnsweredCurrent}
                className={`w-full min-h-[52px] text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7] ${
                  hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                } ${optionClasses}`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${letterClasses}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-[15px] font-semibold leading-snug">
                    {optText}
                  </span>
                </div>

                {hasAnsweredCurrent && isCorrectOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Benar</span>
                  </span>
                )}
                {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626] shrink-0">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Pilihanmu</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Pembahasan */}
        {hasAnsweredCurrent && (
          <div
            className={`mt-6 rounded-xl p-5 border ${
              isCurrentCorrect
                ? 'bg-[#059669]/10 border-[#059669]/30'
                : 'bg-[#DC2626]/10 border-[#DC2626]/30'
            }`}
          >
            <div className="flex items-center gap-2 font-display text-sm font-bold mb-1.5">
              {isCurrentCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#059669]" aria-hidden="true" />
                  <span className="text-[#065F46]">Jawaban Benar!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
                  <span className="text-[#991B1B]">
                    Kurang Tepat — Jawaban benar adalah {OPTION_LETTERS[currentQuestion.correctIndex]}
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              <strong>Pembahasan: </strong>
              {currentQuestion.explanation}
            </p>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#6C5CE7] text-white hover:bg-[#5B4BD6] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
