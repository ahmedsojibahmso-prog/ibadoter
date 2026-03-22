import React from 'react';
import { useAppContext } from '@/context/AppContext';
import { Play, Pause, SkipBack, SkipForward, FastForward, Rewind } from 'lucide-react';

const toBanglaNum = (num: string | number) => {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/[0-9]/g, (d) => banglaDigits[parseInt(d)]);
};

const formatTime = (time: number) => {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const AudioPlayer = () => {
  const { 
    playingSurah, 
    playingAyah, 
    isPlaying, 
    setIsPlaying, 
    currentTime, 
    duration, 
    seekAudio,
    playAudio 
  } = useAppContext();

  if (!playingSurah) return null;

  const progress = (currentTime / duration) * 100 || 0;

  return (
    <div className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 w-[95%] max-w-2xl z-50">
      <div className="bg-[#1a110a] border border-[#a87b33]/40 rounded-[20px] md:rounded-[24px] p-4 md:p-6 shadow-2xl relative overflow-hidden">
        {/* Header Info */}
        <div className="flex justify-between items-center mb-4 md:mb-6">
          <div className="font-bangla text-[#a87b33] text-[10px] md:text-sm font-bold flex items-center gap-1">
            <span>আয়াত -</span>
            <span>{playingAyah ? toBanglaNum(playingAyah) : '---'}</span>
          </div>
          <div className="font-bangla text-[#a87b33] text-sm md:text-lg font-bold truncate ml-4">
            {playingSurah.name}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5 md:space-y-2 mb-4 md:mb-6">
          <div className="flex justify-between text-[9px] md:text-[11px] text-[#a87b33]/70 font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <div className="relative h-1 md:h-1.5 w-full bg-[#a87b33]/20 rounded-full cursor-pointer group"
               onClick={(e) => {
                 const rect = e.currentTarget.getBoundingClientRect();
                 const x = e.clientX - rect.left;
                 const pct = x / rect.width;
                 seekAudio(pct * duration);
               }}>
            <div 
              className="absolute left-0 top-0 h-full bg-[#f1c40f] rounded-full shadow-[0_0_8px_#f1c40f]"
              style={{ width: `${progress}%` }}
            />
            <div 
              className="absolute h-3 w-3 md:h-4 md:w-4 bg-[#f1c40f] border-2 border-[#1a110a] rounded-full -top-[4px] md:-top-[5px] shadow-lg transition-transform group-hover:scale-110"
              style={{ left: `calc(${progress}% - 6px)` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 md:gap-10">
          <button className="text-[#a87b33] hover:text-[#f1c40f] transition-colors p-2 hidden sm:block">
            <SkipBack size={18} />
          </button>
          <button className="text-[#a87b33] hover:text-[#f1c40f] transition-colors p-1 md:p-2">
            <Rewind size={18} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 md:w-16 md:h-16 bg-[#f1c40f] rounded-full flex items-center justify-center text-[#1a110a] hover:scale-105 transition-all shadow-[0_0_20px_rgba(241,196,15,0.3)] active:scale-95"
          >
            {isPlaying ? <Pause size={24} className="md:w-8 md:h-8" fill="currentColor" /> : <Play size={24} className="md:w-8 md:h-8 ml-1" fill="currentColor" />}
          </button>

          <button className="text-[#a87b33] hover:text-[#f1c40f] transition-colors p-1 md:p-2">
            <FastForward size={18} />
          </button>
          <button className="text-[#a87b33] hover:text-[#f1c40f] transition-colors p-2 hidden sm:block">
            <SkipForward size={18} />
          </button>
        </div>

        {/* Glossy Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 to-transparent opacity-30" />
      </div>
    </div>
  );
};

export default AudioPlayer;
