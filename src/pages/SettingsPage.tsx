import { useAppContext } from '@/context/AppContext';
import Footer from '@/components/Footer';

const SettingsPage = () => {
  const { theme, setTheme, language, setLanguage, voiceLang, setVoiceLang } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="dark-plus-bg">
        <section className="px-4 pt-32 pb-20 text-center space-y-4">
          <h1 className="font-bangla font-bold text-4xl sm:text-5xl text-white">সেটিংস</h1>
          <p className="font-bangla font-medium text-white/80 text-lg">আপনার পছন্দ অনুযায়ী কাস্টমাইজ করুন</p>
        </section>
      </div>

      <div className="flex-1 bg-white/95 dark:bg-[#1a110a] py-10">
        <section className="px-4 pb-12 max-w-xl mx-auto space-y-6">
          {/* Theme */}
          <div className="glass-card-static p-6 space-y-4">
            <div>
              <h3 className="font-bangla font-semibold text-primary">☀️ থিম সেটিংস</h3>
              <p className="font-bangla text-muted-foreground text-sm">লাইট বা ডার্ক মোড বেছে নিন</p>
            </div>
            <div className="flex gap-3">
              {(['light', 'dark'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`flex-1 px-4 py-3 rounded-xl font-bangla text-sm transition-all ${
                    theme === t
                      ? 'bg-primary/20 border-2 border-primary text-primary'
                      : 'glass-card-static text-muted-foreground'
                  }`}
                >
                  {t === 'light' ? '☀️ লাইট মোড' : '🌙 ডার্ক মোড'} {theme === t && '✓'}
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div className="glass-card-static p-6 space-y-4">
            <div>
              <h3 className="font-bangla font-semibold text-primary">🌐 ভাষা সেটিংস</h3>
              <p className="font-bangla text-muted-foreground text-sm">সম্পূর্ণ সাইটের ভাষা পরিবর্তন হবে</p>
            </div>
            <div className="flex gap-3">
              {([{ key: 'bn', label: '🇧🇩 বাংলা' }, { key: 'en', label: '🇬🇧 English' }] as const).map(l => (
                <button
                  key={l.key}
                  onClick={() => setLanguage(l.key)}
                  className={`flex-1 px-4 py-3 rounded-xl font-bangla text-sm transition-all ${
                    language === l.key
                      ? 'bg-primary/20 border-2 border-primary text-primary'
                      : 'glass-card-static text-muted-foreground'
                  }`}
                >
                  {l.label} {language === l.key && '✓'}
                </button>
              ))}
            </div>
          </div>

          {/* Voice */}
          <div className="glass-card-static p-6 space-y-4">
            <div>
              <h3 className="font-bangla font-semibold text-primary">🔊 ভয়েস সেটিংস</h3>
              <p className="font-bangla text-muted-foreground text-sm">দোয়া পাঠের ভাষা নির্বাচন</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              {([
                { key: 'ar-SA', label: '🕌 আরবি' },
                { key: 'bn-BD', label: '🇧🇩 বাংলা' },
                { key: 'en-US', label: '🇬🇧 ইংরেজি' },
              ] as const).map(v => (
                <button
                  key={v.key}
                  onClick={() => setVoiceLang(v.key)}
                  className={`flex-1 min-w-[100px] px-4 py-3 rounded-xl font-bangla text-sm transition-all ${
                    voiceLang === v.key
                      ? 'bg-primary/20 border-2 border-primary text-primary'
                      : 'glass-card-static text-muted-foreground'
                  }`}
                >
                  {v.label} {voiceLang === v.key && '✓'}
                </button>
              ))}
            </div>
          </div>

          {/* App Info */}
          <div className="text-center space-y-2 pt-6 border-t border-border">
            <div className="flex items-center justify-center gap-2">
              <span>☪️</span>
              <span className="font-bangla font-bold text-primary">ইবাদতের সাথী</span>
            </div>
            <p className="text-muted-foreground text-xs font-english">Version 2.0.0</p>
            <p className="text-muted-foreground text-xs font-bangla">
              নামাজের সময়: Aladhan API • কোরআন: Al-Quran Cloud API
            </p>
            <p className="text-muted-foreground text-xs font-english">
              © 2026 Made with ❤️ by Jarif
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default SettingsPage;
