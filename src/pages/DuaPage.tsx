import { useState, useRef } from 'react';
import { duaCategories } from '@/data/duas';
import { useAppContext } from '@/context/AppContext';
import Footer from '@/components/Footer';
import { Play, Pause, ChevronDown, ChevronUp } from 'lucide-react';

const DuaPage = () => {
  const { language, t, voiceLang } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('morning');
  const [playingDua, setPlayingDua] = useState<string | null>(null);
  const [expandedDua, setExpandedDua] = useState<string | null>(null);
  const synthRef = useRef(window.speechSynthesis);

  const activeData = duaCategories.find(c => c.id === activeCategory);

  const handlePlay = (duaName: string, arabicText: string) => {
    synthRef.current.cancel();

    if (playingDua === duaName) {
      setPlayingDua(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(arabicText);
    utterance.lang = voiceLang;
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.onend = () => setPlayingDua(null);
    utterance.onerror = () => setPlayingDua(null);

    synthRef.current.speak(utterance);
    setPlayingDua(duaName);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="bg-[#0c0804] border-b border-[#d4a017]/5 py-20">
        <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 border border-[#d4a017]/20 bg-[#1a110a] rounded-full px-5 py-2 text-[10px] font-bangla font-semibold text-[#d4a017] tracking-wider uppercase">
              🤲 {t.dua.daily}
            </span>
          </div>
          <h1 className="font-bangla font-bold text-5xl sm:text-7xl text-white tracking-tight drop-shadow-2xl">
            {t.dua.collection}
          </h1>
          <div className="space-y-4 pt-2">
            <p className="font-arabic text-3xl md:text-4xl text-[#d4a017] leading-relaxed drop-shadow-md" dir="rtl">
              {t.dua.heroArabic}
            </p>
            <p className="font-bangla text-white/80 text-sm md:text-base max-w-2xl mx-auto leading-relaxed italic">
              {t.dua.heroTranslation}
            </p>
          </div>
        </section>
      </div>

      <div className="flex-1 bg-white/95 dark:bg-[#1a110a] py-10">
        {/* Category Tabs */}
        <section className="px-4 pb-6 max-w-5xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {duaCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-6 py-2 rounded-full font-bangla text-[15px] transition-all duration-300 border ${
                  activeCategory === cat.id
                    ? 'bg-[#d4a017] border-[#d4a017] text-[#130d08] font-bold shadow-lg shadow-[#d4a017]/20'
                    : 'bg-white/50 border-[#d4a017]/30 text-[#8b5f0f] hover:border-[#d4a017] hover:bg-[#d4a017]/5'
                }`}
              >
                {cat.icon} {language === 'bn' ? cat.name : cat.englishName}
              </button>
            ))}
          </div>
        </section>

        {/* Duas */}
        <section className="px-4 pb-12 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mt-4 mb-6 transition-all animate-fade-in pl-1">
            <span className="text-2xl">{activeData?.icon}</span>
            <h2 className="font-bangla font-bold text-2xl dark:text-[#f7d76e] text-[#5f3b07]">{language === 'bn' ? activeData?.name : activeData?.englishName}</h2>
          </div>
          <div className="space-y-4">
          {activeData?.duas.map((dua, idx) => {
            const duaKey = `${activeCategory}-${idx}`;
            const isExpanded = expandedDua === duaKey;
            const isCurrentlyPlaying = playingDua === duaKey;
            return (
              <div key={duaKey} className="glass-card-static p-6 space-y-4 animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bangla font-semibold text-primary">{language === 'bn' ? dua.name : dua.englishName}</h3>
                    <span className="text-muted-foreground text-xs font-bangla">({language === 'bn' ? dua.source : dua.englishSource})</span>
                  </div>
                  <button
                    onClick={() => handlePlay(duaKey, dua.arabic)}
                    className="shrink-0 w-12 h-12 rounded-full bg-[#fdf3de] dark:bg-[#d4a017]/10 text-[#d4a017] flex items-center justify-center hover:bg-[#d4a017] hover:text-[#130d08] transition-all shadow-sm group"
                  >
                    {isCurrentlyPlaying ? (
                      <Pause size={18} fill="currentColor" strokeWidth={1} />
                    ) : (
                      <Play size={18} fill="currentColor" strokeWidth={1} className="ml-1" />
                    )}
                  </button>
                </div>

                {/* Arabic Text */}
                <p className="font-arabic text-xl text-primary text-center leading-[2.2]" dir="rtl">
                  {dua.arabic}
                </p>

                {/* Transliteration */}
                <div>
                  <p className="text-xs text-muted-foreground font-bangla mb-1">{t.dua.pronunciation}</p>
                  <p className="font-bangla text-sm text-muted-foreground italic">{language === 'bn' ? dua.transliteration : dua.englishTransliteration}</p>
                </div>

                {/* Expandable Translation */}
                <button
                  onClick={() => setExpandedDua(isExpanded ? null : duaKey)}
                  className="flex items-center gap-2 text-[#d4a017] text-sm font-bangla hover:text-[#f7d76e] transition-colors group"
                >
                  <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                    <ChevronDown size={14} />
                  </div>
                  {t.dua.translation}
                </button>
                {isExpanded && (
                  <p className="font-bangla text-sm text-muted-foreground bg-muted/30 rounded-lg p-3">
                    {language === 'bn' ? dua.banglaTranslation : dua.englishTranslation}
                  </p>
                )}
              </div>
            );
          })}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default DuaPage;
