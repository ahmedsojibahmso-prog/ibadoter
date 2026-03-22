import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, TranslationKeys } from '../translations/translations';

type Theme = 'dark' | 'light';
type Language = 'bn' | 'en';
type VoiceLang = 'ar-SA' | 'bn-BD' | 'en-US';

interface AppContextType {
  theme: Theme;
  setTheme: (t: Theme) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  voiceLang: VoiceLang;
  setVoiceLang: (v: VoiceLang) => void;
  division: string;
  setDivision: (d: string) => void;
  district: string;
  setDistrict: (d: string) => void;
  // Audio Player State
  playingSurah: { number: number; name: string } | null;
  playingAyah: number | null;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  currentTime: number;
  duration: number;
  playAudio: (surah: { number: number; name: string }, ayah?: number) => void;
  seekAudio: (time: number) => void;
  t: TranslationKeys;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => 
    (localStorage.getItem('ibadot-theme') as Theme) || 'light'
  );
  const [language, setLanguageState] = useState<Language>(() => 
    (localStorage.getItem('ibadot-lang') as Language) || 'bn'
  );
  const [voiceLang, setVoiceLangState] = useState<VoiceLang>(() => 
    (localStorage.getItem('ibadot-voice') as VoiceLang) || 'ar-SA'
  );
  const [division, setDivisionState] = useState(() => 
    localStorage.getItem('ibadot-division') || 'ঢাকা'
  );
  const [district, setDistrictState] = useState(() => 
    localStorage.getItem('ibadot-district') || 'গাজীপুর'
  );

  // Audio State
  const [playingSurah, setPlayingSurah] = useState<{ number: number; name: string } | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.ontimeupdate = () => setCurrentTime(audioRef.current?.currentTime || 0);
      audioRef.current.onloadedmetadata = () => setDuration(audioRef.current?.duration || 0);
      audioRef.current.onended = () => setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('ibadot-theme', theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);
  const setLanguage = (l: Language) => {
    setLanguageState(l);
    localStorage.setItem('ibadot-lang', l);
  };
  const setVoiceLang = (v: VoiceLang) => {
    setVoiceLangState(v);
    localStorage.setItem('ibadot-voice', v);
  };
  const setDivision = (d: string) => {
    setDivisionState(d);
    localStorage.setItem('ibadot-division', d);
  };
  const setDistrict = (d: string) => {
    setDistrictState(d);
    localStorage.setItem('ibadot-district', d);
  };

  const playAudio = (surah: { number: number; name: string }, ayah?: number) => {
    if (playingSurah?.number === surah.number && playingAyah === ayah) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
      return;
    }

    setPlayingSurah(surah);
    setPlayingAyah(ayah || null);
    
    const audioUrl = ayah 
      ? `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${surah.number}${String(ayah).padStart(3, '0')}.mp3`
      : `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${surah.number}001.mp3`; // This should be full surah but for now we follow existing pattern

    if (audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const seekAudio = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const t = translations[language];

  return (
    <AppContext.Provider value={{
      theme, setTheme, language, setLanguage, voiceLang, setVoiceLang,
      division, setDivision, district, setDistrict,
      playingSurah, playingAyah, isPlaying, setIsPlaying, currentTime, duration, playAudio, seekAudio, t
    }}>
      {children}
    </AppContext.Provider>
  );
};
