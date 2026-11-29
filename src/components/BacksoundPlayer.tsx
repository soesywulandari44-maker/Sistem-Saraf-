import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Upload, ChevronUp, ChevronDown } from 'lucide-react';
import { avatarAmbientSynth } from '../utils/avatarAmbientSynth';

interface BacksoundPlayerProps {
  externalPlayingSignal?: number;
}

export const BacksoundPlayer: React.FC<BacksoundPlayerProps> = ({ externalPlayingSignal = 0 }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(45);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null);
  const [customTrackName, setCustomTrackName] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const manuallyPausedRef = useRef<boolean>(false);

  const startPlayback = useCallback(async () => {
    if (manuallyPausedRef.current) return false;
    if (customAudioUrl && audioRef.current) {
      avatarAmbientSynth.stop();
      audioRef.current.volume = volume / 100;
      audioRef.current.loop = true;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return true;
      } catch {
        setIsPlaying(false);
        return false;
      }
    } else {
      avatarAmbientSynth.setVolume(volume / 100);
      const started = await avatarAmbientSynth.start();
      setIsPlaying(started);
      return started;
    }
  }, [customAudioUrl, volume]);

  // Attempt automatic playback on page open & unlock immediately on any first interaction
  useEffect(() => {
    let active = true;

    const tryAutoStart = async () => {
      if (!active || manuallyPausedRef.current) return;
      const started = await startPlayback();
      if (started && active) {
        window.removeEventListener('pointerdown', handleFirstGesture);
        window.removeEventListener('keydown', handleFirstGesture);
        window.removeEventListener('touchstart', handleFirstGesture);
      }
    };

    const handleFirstGesture = () => {
      void tryAutoStart();
    };

    void tryAutoStart();
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });

    return () => {
      active = false;
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
    };
  }, [startPlayback]);

  useEffect(() => {
    return () => {
      avatarAmbientSynth.stop();
      if (customAudioUrl) {
        URL.revokeObjectURL(customAudioUrl);
      }
    };
  }, [customAudioUrl]);

  // Triggered when clicking "Mulai Belajar"
  useEffect(() => {
    if (externalPlayingSignal > 0 && !isPlaying && !manuallyPausedRef.current) {
      void startPlayback();
    }
  }, [externalPlayingSignal, isPlaying, startPlayback]);

  const stopPlayback = () => {
    avatarAmbientSynth.stop();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  const handleTogglePlay = async () => {
    if (isPlaying) {
      manuallyPausedRef.current = true;
      stopPlayback();
    } else {
      manuallyPausedRef.current = false;
      await startPlayback();
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    avatarAmbientSynth.setVolume(nextVol / 100);
    if (audioRef.current) {
      audioRef.current.volume = nextVol / 100;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setCustomAudioUrl(nextUrl);
    setCustomTrackName(file.name.replace(/\.[^/.]+$/, ''));
    manuallyPausedRef.current = false;

    avatarAmbientSynth.stop();
    window.setTimeout(async () => {
      if (audioRef.current) {
        audioRef.current.src = nextUrl;
        audioRef.current.volume = volume / 100;
        audioRef.current.loop = true;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
    }, 50);
  };

  const handleResetToSynth = async () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
    }
    setCustomAudioUrl(null);
    setCustomTrackName(null);
    manuallyPausedRef.current = false;
    avatarAmbientSynth.setVolume(volume / 100);
    const started = await avatarAmbientSynth.start();
    setIsPlaying(started);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      <audio ref={audioRef} loop className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        className="hidden"
        aria-label="Pilih file audio OST Avatar dari perangkat"
      />

      {isExpanded && (
        <div className="w-80 bg-white border border-slate-200 rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
            <div>
              <div className="text-[11px] font-bold text-[#6C5CE7]">Backsound Otomatis &amp; Looping</div>
              <div className="font-display text-sm font-bold text-slate-900 truncate max-w-[210px]">
                {customTrackName ?? 'Nuansa Avatar · Kalimba & Seruling'}
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {customTrackName
                  ? 'Memutar file audio lokal secara berulang.'
                  : 'Aransemen pentatonik berulang tanpa henti.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Tutup panel musik"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                {volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#0984E3]" />}
                <span>Volume Musik</span>
              </span>
              <span className="font-mono-num text-[#6C5CE7]">{volume}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Volume musik latar"
              className="w-full accent-[#6C5CE7] cursor-pointer"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold bg-[#F8F9FA] border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#0984E3]" aria-hidden="true" />
              <span>Muat File MP3 OST Sendiri</span>
            </button>
            {customTrackName && (
              <button
                type="button"
                onClick={handleResetToSynth}
                className="text-[11px] font-bold text-[#6C5CE7] hover:underline cursor-pointer py-1"
              >
                Kembali ke Melodi Kalimba Bawaan
              </button>
            )}
          </div>
        </div>
      )}

      <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-md">
        <button
          type="button"
          onClick={handleTogglePlay}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            isPlaying
              ? 'bg-[#6C5CE7] text-white'
              : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
          }`}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5" aria-hidden="true" />}
          <span>{isPlaying ? 'Jeda Musik' : 'Putar Musik Avatar'}</span>
        </button>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-label="Pengaturan volume dan file musik"
          className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#007A78]" aria-hidden="true" />
          <ChevronUp className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
