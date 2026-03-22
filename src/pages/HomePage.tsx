import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '@/context/AppContext';
import { divisions, divisionCityMap } from '@/data/locations';
import { hadiths, quotes } from '@/data/hadiths';
import Footer from '@/components/Footer';
import { MapPin, Clock, BookOpen, HandMetal } from 'lucide-react';

interface PrayerTimes {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

interface HijriDate {
  day: string;
  month: { en: string; ar: string };
  year: string;
}

const prayerNames = [
  { key: 'Fajr', bn: 'ফজর', icon: '🌅', jamat: '+25' },
  { key: 'Dhuhr', bn: 'যোহর', icon: '☀️', jamat: '+30' },
  { key: 'Asr', bn: 'আসর', icon: '🌤️', jamat: '+20' },
  { key: 'Maghrib', bn: 'মাগরিব', icon: '🌆', jamat: '+10' },
  { key: 'Isha', bn: 'ইশা', icon: '🌙', jamat: '+25' },
];

const toBanglaNum = (num: string | number) => {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/[0-9]/g, (d) => banglaDigits[parseInt(d)]);
};

const formatTime12 = (time24: string) => {
  if (!time24) return '';
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${period}`;
};

const addMinutes = (time24: string, mins: number) => {
  if (!time24) return '';
  const [h, m] = time24.split(':').map(Number);
  const totalM = h * 60 + m + mins;
  const newH = Math.floor(totalM / 60) % 24;
  const newM = totalM % 60;
  return `${newH}:${newM.toString().padStart(2, '0')}`;
};

const getBanglaDate = () => {
  const date = new Date();
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
  try {
    return date.toLocaleDateString('bn-BD', options);
  } catch {
    return date.toLocaleDateString('en-US', options);
  }
};

const getGregorianDate = () => {
  const date = new Date();
  try {
    return date.toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return date.toLocaleDateString();
  }
};

const HomePage = () => {
  const { division, setDivision, district, setDistrict, theme, language } = useAppContext();
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [hijriDate, setHijriDate] = useState<HijriDate | null>(null);
  const [countdown, setCountdown] = useState({ hours: 0, minutes: 0, seconds: 0, nextPrayer: '' });
  const [loading, setLoading] = useState(true);

  const dayOfYear = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }, []);

  const todayHadith = hadiths[dayOfYear % hadiths.length];
  const todayQuote = quotes[dayOfYear % quotes.length];

  useEffect(() => {
    const cityName = divisionCityMap[district] || 'Dhaka';
    setLoading(true);
    fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(cityName)}&country=BD&method=1`)
      .then(res => res.json())
      .then(data => {
        if (data.data) {
          const t = data.data.timings;
          setPrayerTimes({
            Fajr: t.Fajr?.split(' ')[0] || '',
            Dhuhr: t.Dhuhr?.split(' ')[0] || '',
            Asr: t.Asr?.split(' ')[0] || '',
            Maghrib: t.Maghrib?.split(' ')[0] || '',
            Isha: t.Isha?.split(' ')[0] || '',
          });
          if (data.data.date?.hijri) {
            setHijriDate(data.data.date.hijri);
          }
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [district]);

  // Countdown timer
  useEffect(() => {
    if (!prayerTimes) return;

    const updateCountdown = () => {
      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      const prayers = prayerNames.map(p => {
        const time = prayerTimes[p.key as keyof PrayerTimes];
        const [h, m] = time.split(':').map(Number);
        return { ...p, totalMinutes: h * 60 + m, time };
      });

      let next = prayers.find(p => p.totalMinutes > currentMinutes);
      if (!next) next = prayers[0]; // Tomorrow's Fajr

      let diff = next.totalMinutes - currentMinutes;
      if (diff < 0) diff += 24 * 60;

      const diffSeconds = diff * 60 - now.getSeconds();
      setCountdown({
        hours: Math.floor(diffSeconds / 3600),
        minutes: Math.floor((diffSeconds % 3600) / 60),
        seconds: diffSeconds % 60,
        nextPrayer: next.bn,
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [prayerTimes]);

  const getNextPrayerKey = () => {
    if (!prayerTimes) return '';
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    for (const p of prayerNames) {
      const time = prayerTimes[p.key as keyof PrayerTimes];
      const [h, m] = time.split(':').map(Number);
      if (h * 60 + m > currentMinutes) return p.key;
    }
    return 'Fajr';
  };

  const nextPrayerKey = getNextPrayerKey();

  // Ramadan calculation from Hijri
  const ramadanInfo = useMemo(() => {
    if (!hijriDate) return null;
    const hijriMonth = hijriDate.month.en;
    if (hijriMonth === 'Ramaḍān' || hijriMonth === 'Ramadan') {
      const day = parseInt(hijriDate.day);
      const daysLeft = 30 - day;
      return { isRamadan: true, day, daysLeft };
    }
    return { isRamadan: false, day: 0, daysLeft: 0 };
  }, [hijriDate]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Hero - Premium Dark */}
      <div className="bg-[#0c0804] border-b border-[#d4a017]/5 pt-28 pb-16 transition-colors duration-500">
        <section className="px-4 text-center space-y-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Live Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 border border-[#d4a017]/20 bg-[#1a110a] rounded-full px-5 py-2 text-[10px] font-bangla font-bold text-[#d4a017] tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4a017] animate-pulse shadow-[0_0_8px_#d4a017]" />
                <span>{language === 'bn' ? 'লাইভ নামাজের সময়' : 'Live prayer time'}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="font-bangla font-bold text-5xl sm:text-7xl text-white tracking-tight drop-shadow-2xl">
              {language === 'bn' ? 'ইবাদতের সাথী' : 'Ibadoter Sathi'}
            </h1>

            {/* Arabic Subtitle */}
            <p className="font-arabic text-3xl sm:text-4xl text-[#d4a017] drop-shadow-md pb-2" dir="rtl">
              الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ
            </p>

            {/* Date Badges */}
            <div className="flex flex-wrap justify-center gap-3">
              <span className="border border-[#d4a017]/10 bg-[#1a110a] rounded-xl px-4 py-2 text-[11px] font-bangla font-medium text-white/80 shadow-md">
                🗓️ {getGregorianDate()}
              </span>
              <span className="border border-[#d4a017]/10 bg-[#1a110a] rounded-xl px-4 py-2 text-[11px] font-bangla font-medium text-white/80 shadow-md">
                📅 {getBanglaDate()}
              </span>
              {hijriDate && (
                <span className="border border-[#d4a017]/10 bg-[#1a110a] rounded-xl px-4 py-2 text-[11px] font-bangla font-medium text-white/80 shadow-md">
                  ☪️ {toBanglaNum(hijriDate.day)} {hijriDate.month.ar} {toBanglaNum(hijriDate.year)}
                </span>
              )}
            </div>
          </div>
        </section>
      </div>

      <div className="flex-1 dark:bg-[#0c0804] bg-[#fcf8ef] pt-12 transition-colors duration-500">
        {/* Location Selector */}
        <section className="px-4 pb-12">
          <div className="max-w-2xl mx-auto -mt-24 relative z-10">
            <div className={`${theme === 'dark' ? 'bg-[#1a110a] border-[#d4a017]/20' : 'bg-[#f4efe0] border-[#d9b663]/30'} shadow-2xl rounded-[32px] p-8 space-y-6 border transition-all duration-500`}>
              <div className={`${theme === 'dark' ? 'text-[#d4a017] border-[#d4a017]/10' : 'text-[#8b5f0f] border-[#d9b663]/20'} flex items-center gap-3 font-bangla border-b pb-4`}>
                <MapPin size={22} className={theme === 'dark' ? 'text-[#d4a017]' : 'text-[#8b5f0f]'} />
                <span className="font-bold text-xl tracking-tight">আপনার অবস্থান নির্বাচন করুন</span>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className={`${theme === 'dark' ? 'text-[#d4a017]/60' : 'text-[#8c5e2b]/70'} text-[11px] font-bangla ml-1 font-bold uppercase tracking-wider`}>বিভাগ</label>
                  <select
                    value={division}
                    onChange={(e) => {
                      setDivision(e.target.value);
                      const firstDistrict = divisions[e.target.value]?.[0] || '';
                      setDistrict(firstDistrict);
                    }}
                    className={`${theme === 'dark' ? 'bg-[#0c0804] border-[#d4a017]/10 text-[#d4a017]' : 'bg-white border-[#d9b663]/20 text-[#402410]'} w-full rounded-2xl px-5 py-3.5 font-bangla text-sm focus:border-[#d4a017] outline-none transition-all shadow-sm`}
                  >
                    {Object.keys(divisions).map(div => (
                      <option key={div} value={div} className={theme === 'dark' ? 'bg-[#1a110a]' : ''}>{div}</option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className={`${theme === 'dark' ? 'text-[#d4a017]/60' : 'text-[#8c5e2b]/70'} text-[11px] font-bangla ml-1 font-bold uppercase tracking-wider`}>জেলা</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className={`${theme === 'dark' ? 'bg-[#0c0804] border-[#d4a017]/10 text-[#d4a017]' : 'bg-white border-[#d9b663]/20 text-[#402410]'} w-full rounded-2xl px-5 py-3.5 font-bangla text-sm focus:border-[#d4a017] outline-none transition-all shadow-sm`}
                  >
                    {(divisions[division] || []).map(d => (
                      <option key={d} value={d} className={theme === 'dark' ? 'bg-[#1a110a]' : ''}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className={`${theme === 'dark' ? 'text-[#d4a017]/50' : 'text-[#8c5e2b]/60'} flex items-center justify-center gap-2 text-xs font-bangla pt-2 mt-4 border-t border-[#d4a017]/5`}>
                 <MapPin size={14} /> {district}, {division}
              </div>
            </div>
          </div>
        </section>

        {/* Prayer Cards */}
        <section className="px-4 pb-20">
          <div className="max-w-5xl mx-auto">
            {loading ? (
              <div className="text-center text-[#d4a017] font-bangla py-12 text-lg animate-pulse">নামাজের সময় লোড হচ্ছে...</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6">
                {prayerNames.map((prayer) => {
                  const isNext = prayer.key === nextPrayerKey;
                  const time = prayerTimes?.[prayer.key as keyof PrayerTimes] || '';
                  const jamatTime = addMinutes(time, parseInt(prayer.jamat));
                  return (
                    <div
                      key={prayer.key}
                      className={`${theme === 'dark' ? 'bg-[#1a110a] border-[#d4a017]/5' : 'bg-[#f4efe0] border-[#d9b663]/20 shadow-md'} rounded-[32px] p-6 text-center flex flex-col items-center justify-center space-y-3 transition-all duration-300 border ${
                        isNext ? `ring-2 ring-[#d4a017] ring-offset-4 ${theme === 'dark' ? 'ring-offset-[#0c0804]' : 'ring-offset-[#fcf8ef]'}` : ''
                      }`}
                    >
                      <div className="text-4xl mb-1 drop-shadow-md">{prayer.icon}</div>
                      <div className={`${theme === 'dark' ? 'text-[#d4a017]' : 'text-[#8b5f0f]'} font-bangla font-bold text-base`}>{prayer.bn}</div>
                      <div className={`${theme === 'dark' ? 'text-white' : 'text-[#402410]'} font-english text-xl font-black`}>
                        {formatTime12(time)}
                      </div>
                      <div className={`${theme === 'dark' ? 'text-[#d4a017]/60' : 'text-[#a87b33]/70'} text-[10px] font-bangla font-bold uppercase tracking-widest`}>
                        জামাত: {formatTime12(jamatTime)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Countdown Scheduler Section */}
        <section className="px-4 pb-16">
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex flex-col items-center gap-2">
               <div className="flex items-center gap-2 text-[#a87b33] text-xs font-bangla font-bold">
                 <MapPin size={14} /> {district}, {division}
               </div>
               <h2 className="text-[#a87b33] font-bangla font-black text-2xl tracking-tight">আজকের নামাজের সময়সূচী</h2>
            </div>

            <div className={`${theme === 'dark' ? 'bg-[#1a110a] border-[#d4a017]/20 shadow-2xl' : 'bg-[#fdfaf3] border-[#d9b663]/30 shadow-xl'} rounded-[32px] p-6 md:p-10 transition-all duration-500`}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Next Prayer Label */}
                <div className="text-center md:text-left space-y-1 w-full md:w-1/4">
                  <p className={`${theme === 'dark' ? 'text-[#d4a017]/60' : 'text-[#a87b33]/60'} text-[10px] font-bangla font-black uppercase tracking-[0.2em]`}>পরবর্তী নামাজ</p>
                  <h3 className={`${theme === 'dark' ? 'text-white' : 'text-[#402410]'} font-bangla font-black text-4xl`}>{countdown.nextPrayer}</h3>
                </div>

                {/* Countdown Digits */}
                <div className="flex items-center gap-4 md:gap-8 justify-center flex-1">
                  {[
                    { val: countdown.hours, label: 'ঘণ্টা' },
                    { val: countdown.minutes, label: 'মিনিট' },
                    { val: countdown.seconds, label: 'সেকেন্ড' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 md:gap-8">
                      {i > 0 && <span className={`${theme === 'dark' ? 'text-[#d4a017]/30' : 'text-[#d9b663]'} text-4xl font-light mb-8`}>:</span>}
                      <div className="text-center space-y-2">
                        <div className={`${theme === 'dark' ? 'bg-[#0c0804] border-[#d4a017]/20 shadow-inner' : 'bg-white border-[#d9b663]/20 shadow-sm'} rounded-[20px] h-16 w-16 md:h-20 md:w-20 flex items-center justify-center`}>
                          <span className={`${theme === 'dark' ? 'text-[#d4a017]' : 'text-[#8b5f0f]'} font-english text-2xl md:text-3xl font-black`}>{String(item.val).padStart(2, '0')}</span>
                        </div>
                        <p className={`${theme === 'dark' ? 'text-white/30' : 'text-[#a87b33]/60'} text-[10px] font-bangla font-bold uppercase tracking-widest`}>{item.label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Remaining Badge */}
                <div className="w-full md:w-1/4 flex justify-center md:justify-end">
                  <div className={`${theme === 'dark' ? 'bg-[#0c0804] border-[#d4a017]/20 shadow-inner' : 'bg-white border-[#d9b663]/20 shadow-sm'} flex items-center gap-2 px-5 py-2.5 rounded-full border`}>
                    <Clock className="text-[#d4a017]" size={16} />
                    <span className={`${theme === 'dark' ? 'text-[#d4a017]' : 'text-[#8b5f0f]'} text-xs font-bangla font-bold`}>বাকি আছে</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Access Links Grid */}
        <section className="px-4 pb-20">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '📖', title: 'আল-কোরআন', sub: language === 'bn' ? '১১৪ সূরা' : '114 Surah', link: '/quran' },
              { icon: '🤲', title: 'দোয়া সংগ্রহ', sub: language === 'bn' ? 'প্রতিদিনের দোয়া' : 'Daily Duas', link: '/dua' },
              { icon: '📜', title: 'ইসলামিক তথ্য', sub: language === 'bn' ? 'প্রয়োজনীয় জ্ঞান' : 'Information', link: '/info' },
              { icon: '⚙️', title: 'সেটিংস', sub: language === 'bn' ? 'থিম ও ভাষা' : 'Settings', link: '/settings' },
            ].map((item) => (
              <Link
                key={item.link}
                to={item.link}
                className={`${theme === 'dark' ? 'bg-[#1a110a] border-[#d4a017]/5 shadow-xl' : 'bg-white border-[#e8e2d5] shadow-md'} p-8 text-center space-y-4 block transition-all duration-300 transform hover:-translate-y-1 border rounded-[32px]`}
              >
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <div className="space-y-1">
                  <div className="dark:text-white text-[#402410] font-bangla font-bold text-base tracking-wide">{item.title}</div>
                  <div className="dark:text-white/40 text-muted-foreground font-bangla text-[10px] font-medium">{item.sub}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Daily Spiritual Section */}
        <section className="px-4 pb-24 space-y-8">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
             <div className={`${theme === 'dark' ? 'bg-[#1a110a] border-[#d4a017]/10' : 'bg-white border-[#e8e2d5]'} p-10 space-y-6 border rounded-[40px] shadow-sm`}>
                <div className="flex items-center justify-between">
                  <h3 className={`${theme === 'dark' ? 'text-[#d4a017]' : 'text-[#8b5f0f]'} font-bangla font-black text-lg`}>📜 আজকের হাদিস</h3>
                  <span className="dark:text-white/30 text-muted-foreground text-[10px] font-bangla font-bold uppercase tracking-widest">{todayHadith.source}</span>
                </div>
                <p className={`${theme === 'dark' ? 'text-white' : 'text-[#402410]'} font-arabic text-3xl leading-loose text-right`} dir="rtl">{todayHadith.arabic}</p>
                <p className={`${theme === 'dark' ? 'text-white/80' : 'text-[#5f3b07]'} font-bangla text-base leading-relaxed italic`}>"{todayHadith.bangla}"</p>
             </div>

             <div className={`${theme === 'dark' ? 'bg-[#1a110a] border-[#d4a017]/10' : 'bg-white border-[#e8e2d5]'} p-10 space-y-6 border rounded-[40px] shadow-sm flex flex-col justify-center`}>
                <h3 className={`${theme === 'dark' ? 'text-[#d4a017]' : 'text-[#8b5f0f]'} font-bangla font-black text-lg`}>💬 ইসলামিক উক্তি</h3>
                <p className={`${theme === 'dark' ? 'text-white' : 'text-[#402410]'} font-bangla text-2xl leading-relaxed text-center font-bold italic`}>
                  "{typeof todayQuote === 'object' ? (todayQuote as any).text || (todayQuote as any).bangla || '' : todayQuote}"
                </p>
             </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );

};

export default HomePage;
