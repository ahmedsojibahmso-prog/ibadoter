import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { surahs } from '@/data/surahs';
import Footer from '@/components/Footer';
import { Search, Play, Pause, SkipBack, SkipForward, ArrowLeft, ArrowRight, Book, Menu, Grid } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

const toBanglaNum = (num: string | number) => {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/[0-9]/g, (d) => banglaDigits[parseInt(d)]);
};

const QuranPage = () => {
  const { surahNumber } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'surah' | 'para'>('surah');
  const { playingSurah, isPlaying, playAudio, t } = useAppContext();
  const [juzMode, setJuzMode] = useState<number | null>(null);

  const filteredSurahs = surahs.filter(s =>
    s.banglaName.includes(searchQuery) ||
    s.arabicName.includes(searchQuery) ||
    s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(s.number).includes(searchQuery)
  );

  const handlePlaySurah = (surah: { number: number; name: string }, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/quran/${surah.number}?autoplay=true`);
  };


  if (surahNumber) {
    return <SurahReader surahNumber={parseInt(surahNumber)} onBack={() => navigate('/quran')} />;
  }

  if (juzMode) {
    return <JuzReader juzNumber={juzMode} onBack={() => setJuzMode(null)} onNavigate={(num) => setJuzMode(num)} />;
  }

  const paras = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0804]">
      {/* Hero */}
      <div className="bg-[#0c0804] border-b border-[#d4a017]/5 py-20">
        <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 border border-[#d4a017]/20 bg-[#1a110a] rounded-full px-4 py-1.5 text-[10px] font-bangla font-semibold text-[#d4a017] tracking-wider uppercase">
               <Book size={12} /> {t.quran.heroInfo}
            </span>
          </div>
          
          <h1 className="font-bangla font-bold text-5xl sm:text-7xl text-white tracking-tight drop-shadow-2xl">
            {t.quran.surahTitle}
          </h1>
          
          <div className="space-y-4 pt-2">
            <p className="font-arabic text-3xl md:text-4xl text-[#d4a017] leading-relaxed drop-shadow-md" dir="rtl">
              {t.quran.heroArabic}
            </p>
            <p className="font-bangla text-white/80 text-sm md:text-base max-w-2xl mx-auto leading-relaxed italic">
              {t.quran.heroBangla}
            </p>
          </div>
        </section>
      </div>

      <div className="flex-1 dark:bg-[#0c0804] bg-[#fcf8ef] pt-10 pb-12">
        {/* Search + Toggle */}
        <section className="px-4 pb-10 max-w-5xl mx-auto">
          <div className="relative max-w-2xl mx-auto mb-8">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a39482]" size={20} />
            <input
              type="text"
              placeholder={t.quran.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full dark:bg-[#0c0804] bg-white border dark:border-[#d4a017]/10 border-[#d9b663]/20 rounded-full pl-14 pr-6 py-4 font-bangla text-sm dark:text-white text-[#3f2a10] placeholder:dark:text-[#a39482]/50 placeholder:text-[#8b5f0f]/40 focus:border-[#d4a017]/50 focus:outline-none transition-all shadow-2xl"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setViewMode('surah')}
              className={`flex items-center justify-center gap-2 px-8 py-3 rounded-full font-bangla text-sm font-bold transition-all border shadow-sm ${
                viewMode === 'surah' 
                  ? 'bg-[#d4a017] text-[#130d08] border-[#d4a017] shadow-lg shadow-[#d4a017]/20' 
                  : 'dark:bg-[#1a110a] bg-white dark:border-[#d4a017]/30 border-[#d9b663]/30 dark:text-[#d4a017] text-[#8b5f0f] hover:bg-[#d4a017]/5'
              }`}
            >
              <Menu size={18} /> {t.quran.surahList} ({toBanglaNum(114)})
            </button>
            <button
              onClick={() => setViewMode('para')}
              className={`flex items-center justify-center gap-2 px-8 py-3 rounded-full font-bangla text-sm font-bold transition-all border shadow-sm ${
                viewMode === 'para' 
                  ? 'bg-[#d4a017] text-[#130d08] border-[#d4a017] shadow-lg shadow-[#d4a017]/20' 
                  : 'dark:bg-[#1a110a] bg-white dark:border-[#d4a017]/30 border-[#d9b663]/30 dark:text-[#d4a017] text-[#8b5f0f] hover:bg-[#d4a017]/5'
              }`}
            >
              <Grid size={18} /> {t.quran.paraList} ({toBanglaNum(30)})
            </button>
          </div>
        </section>

        {/* Content Grid */}
        <section className="px-4 max-w-5xl mx-auto">
          {viewMode === 'surah' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-fade-in">
              {filteredSurahs.map((surah) => (
                <div
                  key={surah.number}
                  onClick={() => navigate(`/quran/${surah.number}`)}
                  className="dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/10 border-[#e3d3ad] rounded-2xl p-4 cursor-pointer hover:border-[#d4a017]/60 hover:shadow-[0_0_20px_rgba(212,160,23,0.3)] dark:hover:shadow-[0_0_20px_rgba(212,160,23,0.2)] shadow-md transition-all duration-300 flex flex-col h-[210px] group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-7 h-7 rounded-full bg-[#d4a017] text-[#130d08] text-[10px] flex items-center justify-center font-english font-bold shadow-lg">
                      {surah.number}
                    </span>
                    <button
                      onClick={(e) => handlePlaySurah({ number: surah.number, name: surah.banglaName }, e)}
                      className="w-8 h-8 rounded-full dark:bg-[#d4a017]/10 bg-[#fde6b0] dark:text-[#d4a017] text-[#5f3b07] flex items-center justify-center hover:bg-[#d4a017] hover:text-[#130d08] transition-colors"
                    >
                      {playingSurah?.number === surah.number && isPlaying ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                    </button>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <span className="font-arabic dark:text-white text-[#2f1a08] text-[24px] group-hover:dark:text-[#d4a017] group-hover:text-[#8b5f0f] transition-colors" dir="rtl">
                      {surah.arabicName}
                    </span>
                  </div>
                  <div className="mt-2 text-center">
                    <p className="font-bangla font-semibold dark:text-[#f7d76e] text-[#5f3b07] text-[13px]">{surah.banglaName}</p>
                    <p className="dark:text-[#a39482] text-[#7d5a16] text-[10px] mt-0.5">{toBanglaNum(surah.ayatCount)} আয়াত</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-fade-in">
              {paras.filter(p => String(p).includes(searchQuery)).map((para) => (
                <div
                  key={para}
                  onClick={() => setJuzMode(para)}
                  className="dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/10 border-[#e3d3ad] rounded-2xl p-4 cursor-pointer hover:border-[#d4a017]/60 hover:shadow-[0_0_20px_rgba(212,160,23,0.3)] dark:hover:shadow-[0_0_20px_rgba(212,160,23,0.2)] transition-all duration-300 flex flex-col h-[210px] items-center justify-center group shadow-md"
                >
                  <div className="w-12 h-12 rounded-full bg-[#d4a017] text-[#130d08] flex items-center justify-center font-bangla font-bold text-xl mb-3 shadow-lg group-hover:scale-110 transition-all">
                    {toBanglaNum(para)}
                  </div>
                  <h3 className="font-bangla font-bold dark:text-white text-[#3f2a10] text-[15px] group-hover:dark:text-[#d4a017] group-hover:text-[#8b5f0f]">পারা {toBanglaNum(para)}</h3>
                  <p className="text-[10px] font-bangla dark:text-[#a39482] text-[#7d5a16] mt-1 text-center">সম্পূর্ণ পারা পড়ুন</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
};

// Surah Reader Component
const SurahReader = ({ surahNumber, onBack }: { surahNumber: number; onBack: () => void }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language, t } = useAppContext();
  const surah = surahs.find(s => s.number === surahNumber);
  const [ayats, setAyats] = useState<{ arabic: string; bangla: string; number: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentAyat, setCurrentAyat] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const autoplay = new URLSearchParams(location.search).get('autoplay') === 'true';

  // Calculate verse key for audio
  const getVerseKey = (surahNum: number, ayatNum: number) => {
    let total = 0;
    for (const s of surahs) {
      if (s.number < surahNum) total += s.ayatCount;
      else break;
    }
    return total + ayatNum;
  };

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,bn.bengali`)
      .then(res => res.json())
      .then(data => {
        if (data.data && data.data.length >= 2) {
          const arabicEdition = data.data[0].ayahs;
          const banglaEdition = data.data[1].ayahs;
          const combined = arabicEdition.map((a: any, i: number) => ({
            arabic: a.text,
            bangla: banglaEdition[i]?.text || '',
            number: a.numberInSurah,
          }));
          setAyats(combined);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    return () => {
      audioRef.current?.pause();
    };
  }, [surahNumber]);

  useEffect(() => {
    if (autoplay && !loading && ayats.length > 0) {
      playAyat(1);
      // Clean URL
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [autoplay, loading, ayats]);

  const playAyat = (ayatNum: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    const verseKey = getVerseKey(surahNumber, ayatNum);
    const audio = new Audio(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${verseKey}.mp3`);
    audio.play().catch(console.error);
    setIsPlaying(true);
    setCurrentAyat(ayatNum);
    audio.onended = () => {
      if (ayatNum < (surah?.ayatCount || 0)) {
        playAyat(ayatNum + 1);
      } else {
        setIsPlaying(false);
      }
    };
    audioRef.current = audio;
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause();
      setIsPlaying(false);
    } else {
      playAyat(1);
    }
  };

  if (!surah) return <div className="pt-24 text-center text-foreground font-bangla">সূরা পাওয়া যায়নি</div>;

  return (
    <div className="min-h-screen flex flex-col pt-20 bg-[#0c0804]">
      {/* Header */}
      <div className="bg-[#0c0804] border-b border-[#d4a017]/10">
        <section className="px-4 py-12 max-w-4xl mx-auto relative">
          <button 
            onClick={onBack}
            className="absolute left-4 top-4 flex items-center gap-1.5 text-[#d4a017] font-bangla text-xs hover:text-[#f7d76e] transition-all"
          >
            <ArrowLeft size={14} /> {t.quran.back}
          </button>
          
          <div className="text-center mt-4">
            <div className="inline-flex items-center gap-2 border border-[#d4a017]/20 bg-[#1a110a] rounded-full px-4 py-1.5 text-xs font-bangla text-[#d4a017] font-semibold">
              {t.quran.surah} {language === 'bn' ? toBanglaNum(surah.number) : surah.number} • {language === 'bn' ? toBanglaNum(surah.ayatCount) : surah.ayatCount} {t.quran.ayat}
            </div>
            <h1 className="mt-6 font-arabic text-6xl md:text-7xl text-white leading-tight drop-shadow-lg" dir="rtl">
              {surah.arabicName}
            </h1>
            <p className="mt-3 text-[#a39482] text-[15px] font-english font-medium">
              {surah.englishName} • {surah.type}
            </p>
            <div className="mt-8">
              <button
                onClick={togglePlay}
                className="inline-flex items-center gap-2 bg-[#d4a017] text-[#130d08] px-8 py-3 rounded-xl font-bold text-sm shadow-xl shadow-[#d4a017]/10 hover:bg-[#f7d76e] transform active:scale-95 transition-all"
              >
                {isPlaying ? (
                  <><Pause size={18} fill="currentColor" strokeWidth={1} /> {t.quran.pause}</>
                ) : (
                  <><Play size={18} fill="currentColor" strokeWidth={1} /> {t.quran.playFull}</>
                )}
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="flex-1 dark:bg-[#0c0804] bg-[#fcf8ef] py-12">
        {/* Ayats */}
        <section className="px-4 pb-20 max-w-4xl mx-auto">
          {loading ? (
            <div className="text-center text-muted-foreground font-bangla py-12">{t.quran.loading}</div>
          ) : (
            <div className="space-y-6">
              {ayats.map((ayat, idx) => {
                const isActive = currentAyat === ayat.number && isPlaying;
                return (
                  <div
                    key={ayat.number}
                    className={`dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/5 border-[#e3d3ad] p-6 rounded-xl transition-all duration-300 shadow-sm animate-slide-up ${isActive ? 'ring-1 ring-[#d4a017]/50 shadow-[0_0_25px_rgba(212,160,23,0.25)] dark:shadow-[#d4a017]/10' : 'hover:shadow-md'}`}
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <div className="flex items-center justify-between mb-6 border-b dark:border-[#d4a017]/10 border-[#e3d3ad]/30 pb-4">
                      <span className="w-8 h-8 rounded-full bg-[#d4a017] text-[#130d08] text-xs flex items-center justify-center font-english font-bold shadow-lg">
                        {ayat.number}
                      </span>
                      <button
                        onClick={() => isActive ? togglePlay() : playAyat(ayat.number)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bangla font-bold transition-all ${isActive
                          ? 'bg-[#d4a017] text-[#130d08] shadow-lg shadow-[#d4a017]/20'
                          : 'dark:bg-[#d4a017]/10 bg-[#fde6b0] dark:text-[#d4a017] text-[#5f3b07] hover:opacity-80 border dark:border-[#d4a017]/10 border-[#e3d3ad]/30'
                          }`}
                      >
                        {isActive ? (
                          <><Pause size={14} /> {t.quran.pause}</>
                        ) : (
                          <><Play size={14} /> {t.quran.listen}</>
                        )}
                      </button>
                    </div>
                    <div className="space-y-5">
                      <p className="font-arabic text-2xl sm:text-3xl dark:text-[#d4a017] text-[#4a3721] leading-[2.2] text-right" dir="rtl">
                        {ayat.arabic}
                      </p>
                      <p className="font-bangla dark:text-[#a39482] text-[#5f3b07] text-[15px] leading-relaxed text-right md:text-left">
                        {ayat.bangla}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {!loading && ayats.length > 0 && (
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/10">
              {surahNumber > 1 ? (
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.pause();
                    navigate(`/quran/${surahNumber - 1}`);
                  }}
                  className="flex items-center gap-2 dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/10 border-[#e3d3ad] px-6 py-3 rounded-xl font-bangla text-sm dark:text-[#d4a017] text-[#8b5f0f] hover:bg-[#d4a017]/5 transition-all shadow-md active:scale-95"
                >
                  <ArrowLeft size={16} /> {t.quran.previousSurah}
                </button>
              ) : <div />}
              {surahNumber < 114 ? (
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.pause();
                    navigate(`/quran/${surahNumber + 1}`);
                  }}
                  className="flex items-center gap-2 dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/10 border-[#e3d3ad] px-6 py-3 rounded-xl font-bangla text-sm dark:text-[#d4a017] text-[#8b5f0f] hover:bg-[#d4a017]/5 transition-all shadow-md active:scale-95"
                >
                  {t.quran.nextSurah} <ArrowRight size={16} />
                </button>
              ) : <div />}
            </div>
          )}
        </section>
      </div>
      {/* Floating Audio Player */}
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 glass-card-static p-4 z-40">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-bangla text-muted-foreground truncate">
            {t.quran.ayat} {language === 'bn' ? toBanglaNum(currentAyat) : currentAyat} — {language === 'bn' ? surah.banglaName : surah.englishName}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => currentAyat > 1 && playAyat(currentAyat - 1)}
              className="p-1.5 rounded-full hover:bg-primary/20 text-primary"
            >
              <SkipBack size={14} />
            </button>
            <button
              onClick={togglePlay}
              className="p-2 rounded-full bg-primary text-primary-foreground"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              onClick={() => currentAyat < (surah?.ayatCount || 0) && playAyat(currentAyat + 1)}
              className="p-1.5 rounded-full hover:bg-primary/20 text-primary"
            >
              <SkipForward size={14} />
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const JuzReader = ({ juzNumber, onBack, onNavigate }: { juzNumber: number; onBack: () => void; onNavigate: (num: number) => void }) => {
  const { language, t } = useAppContext();
  const [ayats, setAyats] = useState<{ arabic: string; bangla: string; number: number; surahName: string; globalNumber: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentAyatIndex, setCurrentAyatIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setLoading(true);
    setCurrentAyatIndex(0);
    Promise.all([
      fetch(`https://api.alquran.cloud/v1/juz/${juzNumber}/quran-uthmani`).then(res => res.json()),
      fetch(`https://api.alquran.cloud/v1/juz/${juzNumber}/bn.bengali`).then(res => res.json())
    ])
      .then(([arabicRes, banglaRes]) => {
        if (arabicRes.data && banglaRes.data) {
          const arabicEdition = arabicRes.data.ayahs;
          const banglaEdition = banglaRes.data.ayahs;
          const combined = arabicEdition.map((a: any, i: number) => ({
            arabic: a.text,
            bangla: banglaEdition[i]?.text || '',
            number: a.numberInSurah,
            surahName: a.surah.name,
            globalNumber: a.number
          }));
          setAyats(combined);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    return () => {
      audioRef.current?.pause();
    };
  }, [juzNumber]);

  const playAyat = (index: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (index >= ayats.length) {
      setIsPlaying(false);
      return;
    }
    const ayat = ayats[index];
    const audio = new Audio(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayat.globalNumber}.mp3`);
    audio.play().catch(console.error);
    setIsPlaying(true);
    setCurrentAyatIndex(index);
    audio.onended = () => playAyat(index + 1);
    audioRef.current = audio;
  };

  const handleMainPlayButton = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      playAyat(0); // Restart from 0
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      playAyat(currentAyatIndex);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0804]">
      {/* Hero */}
      <div className="bg-[#0c0804] border-b border-[#d4a017]/10">
        <section className="pt-24 pb-12 px-4 text-center relative">
          <button 
            onClick={onBack} 
            className="absolute left-4 top-24 flex items-center gap-1.5 text-[#d4a017] font-bangla text-xs hover:text-[#f7d76e] transition-colors"
          >
            <ArrowLeft size={14} /> {t.quran.back}
          </button>
          
          <div className="inline-flex items-center gap-2 border border-[#d4a017]/20 bg-[#1a110a] rounded-full px-4 py-1.5 text-xs font-bangla text-[#d4a017] font-semibold">
            {t.quran.para} {language === 'bn' ? toBanglaNum(juzNumber) : juzNumber}
          </div>
          <h1 className="mt-4 font-bangla font-bold text-5xl sm:text-6xl text-white tracking-tight">
            {t.quran.paraList}
          </h1>
          <div className="mt-8">
            <button
              onClick={handleMainPlayButton}
              className="inline-flex items-center justify-center gap-2 bg-[#d4a017] text-[#130d08] px-8 py-3 rounded-xl font-bold text-sm shadow-xl shadow-[#d4a017]/10 hover:bg-[#f7d76e] transform active:scale-95 transition-all"
            >
              {isPlaying ? (
                <><Pause size={18} fill="currentColor" strokeWidth={1} /> {t.quran.pause}</>
              ) : (
                <><Play size={18} fill="currentColor" strokeWidth={1} /> {t.quran.readFull}</>
              )}
            </button>
          </div>
        </section>
      </div>

      <div className="flex-1 dark:bg-[#0c0804] bg-[#fcf8ef] py-12">
        <section className="px-4 pb-20 max-w-4xl mx-auto">
          {loading ? (
            <div className="text-center text-muted-foreground font-bangla py-12">{t.quran.loading}</div>
          ) : (
            <div className="space-y-6">
              {ayats.map((ayat, idx) => {
                const isActive = currentAyatIndex === idx && isPlaying;
                return (
                  <div key={`${ayat.surahName}-${ayat.number}`} className={`dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/5 border-[#e3d3ad] p-6 rounded-xl transition-all duration-300 shadow-sm animate-slide-up ${isActive ? 'ring-1 ring-[#d4a017]/50 shadow-[0_0_25px_rgba(212,160,23,0.25)] dark:shadow-[#d4a017]/10' : 'hover:shadow-md'}`} style={{ animationDelay: `${idx * 50}ms` }}>
                    <div className="flex items-center justify-between mb-6 border-b dark:border-[#d4a017]/10 border-[#e3d3ad]/30 pb-4">
                      <span className="bg-[#d4a017] text-[#130d08] px-4 py-1.5 rounded-full text-[11px] font-bangla font-bold shadow-md">
                        {ayat.surahName} - {t.quran.ayat} {language === 'bn' ? toBanglaNum(ayat.number) : ayat.number}
                      </span>
                      <button
                        onClick={() => isActive ? togglePlay() : playAyat(idx)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bangla font-bold transition-all ${isActive ? 'bg-[#d4a017] text-[#130d08] shadow-lg shadow-[#d4a017]/20' : 'dark:bg-[#d4a017]/10 bg-[#fde6b0] dark:text-[#d4a017] text-[#5f3b07] hover:opacity-80 border dark:border-[#d4a017]/10 border-[#e3d3ad]/30'}`}
                      >
                        {isActive ? <><Pause size={14} /> {t.quran.pause}</> : <><Play size={14} /> {t.quran.listen}</>}
                      </button>
                    </div>
                    <div className="space-y-5">
                      <p className="font-arabic text-2xl sm:text-3xl dark:text-[#d4a017] text-[#4a3721] leading-[2.2] text-right" dir="rtl">{ayat.arabic}</p>
                      <p className="font-bangla dark:text-[#a39482] text-[#5f3b07] text-[15px] leading-relaxed text-right md:text-left">{ayat.bangla}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {!loading && ayats.length > 0 && (
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/10">
              {juzNumber > 1 ? (
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.pause();
                    onNavigate(juzNumber - 1);
                  }}
                  className="flex items-center gap-2 dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/10 border-[#e3d3ad] px-6 py-3 rounded-xl font-bangla text-sm dark:text-[#d4a017] text-[#8b5f0f] hover:bg-[#d4a017]/5 transition-all shadow-md active:scale-95"
                >
                  <ArrowLeft size={16} /> {t.quran.previousPara}
                </button>
              ) : <div />}
              {juzNumber < 30 ? (
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.pause();
                    onNavigate(juzNumber + 1);
                  }}
                  className="flex items-center gap-2 dark:bg-[#1a110a] bg-white border dark:border-[#d4a017]/10 border-[#e3d3ad] px-6 py-3 rounded-xl font-bangla text-sm dark:text-[#d4a017] text-[#8b5f0f] hover:bg-[#d4a017]/5 transition-all shadow-md active:scale-95"
                >
                  {t.quran.nextPara} <ArrowRight size={16} />
                </button>
              ) : <div />}
            </div>
          )}
        </section>
      </div>

      {/* Floating Audio Player */}
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 glass-card-static p-4 z-40">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-bangla text-muted-foreground truncate">
            {t.quran.para} {language === 'bn' ? toBanglaNum(juzNumber) : juzNumber} — {t.quran.ayat} {language === 'bn' ? toBanglaNum(ayats[currentAyatIndex]?.number || 0) : ayats[currentAyatIndex]?.number || 0}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => currentAyatIndex > 0 && playAyat(currentAyatIndex - 1)}
              className="p-1.5 rounded-full hover:bg-primary/20 text-primary"
            >
              <SkipBack size={14} />
            </button>
            <button
              onClick={togglePlay}
              className="p-2 rounded-full bg-primary text-primary-foreground"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              onClick={() => currentAyatIndex < ayats.length && playAyat(currentAyatIndex + 1)}
              className="p-1.5 rounded-full hover:bg-primary/20 text-primary"
            >
              <SkipForward size={14} />
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default QuranPage;
