import { useState } from 'react';
import { islamicInfoData } from '@/data/islamicInfo';
import Footer from '@/components/Footer';
import { X } from 'lucide-react';

type ModalKey = 'namazMethod' | 'rakatTable' | 'wuduSteps' | 'prayerImportance' | 'ramadanInfo' | 'hijriCalendar' | null;

const cards = [
  { key: 'namazMethod' as const, icon: '🕌', title: 'নামাজ পড়ার পদ্ধতি', sub: 'নামাজের সম্পূর্ণ ধাপসমূহ' },
  { key: 'rakatTable' as const, icon: '📊', title: 'নামাজের রাকাত তালিকা', sub: 'প্রতিটি নামাজের রাকাত সংখ্যা' },
  { key: 'wuduSteps' as const, icon: '💧', title: 'অজু করার নিয়ম', sub: 'সঠিকভাবে অজু করার ধাপসমূহ' },
  { key: 'prayerImportance' as const, icon: '⭐', title: 'নামাজের গুরুত্ব', sub: 'ইসলামে নামাজের ফজিলত' },
  { key: 'ramadanInfo' as const, icon: '🌙', title: 'রমজানের তথ্য', sub: 'রমজানের আমল ও বিধিবিধান' },
  { key: 'hijriCalendar' as const, icon: '📅', title: 'ইসলামিক ক্যালেন্ডার', sub: 'হিজরি ১২ মাস ও তারিখ' },
];

const IslamicInfoPage = () => {
  const [activeModal, setActiveModal] = useState<ModalKey>(null);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="dark-plus-bg">
        <section className="px-4 pt-32 pb-20 text-center space-y-4">
          <h1 className="font-bangla font-bold text-4xl sm:text-5xl text-white">ইসলামিক তথ্যাবলী</h1>
          <p className="font-bangla font-medium text-white/80 text-lg">ইসলামের মৌলিক বিষয়াদি জানুন — কার্ড ট্যাপ করুন</p>
        </section>
      </div>

      <div className="flex-1 bg-white/95 dark:bg-[#1a110a] py-10">
        <section className="px-4 pb-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {cards.map(card => (
              <div key={card.key} className="glass-card p-6 space-y-3 cursor-pointer" onClick={() => setActiveModal(card.key)}>
                <div className="text-3xl">{card.icon}</div>
                <h3 className="font-bangla font-semibold text-primary">{card.title}</h3>
                <p className="font-bangla text-muted-foreground text-sm">{card.sub}</p>
                <span className="text-primary text-sm font-bangla">বিস্তারিত দেখুন →</span>
              </div>
            ))}
          </div>
        </section>

        {/* Modal */}
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={() => setActiveModal(null)}>
            <div
              className="glass-card-static max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 space-y-4"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bangla font-bold text-xl text-primary">
                  {islamicInfoData[activeModal]?.title}
                </h2>
                <button onClick={() => setActiveModal(null)} className="p-2 text-muted-foreground hover:text-primary">
                  <X size={20} />
                </button>
              </div>

              {activeModal === 'namazMethod' && (
                <div className="space-y-4">
                  {islamicInfoData.namazMethod.steps.map(s => (
                    <div key={s.step} className="flex gap-3">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-bangla">{s.step}</span>
                      <div>
                        <h4 className="font-bangla font-semibold text-primary">{s.title}</h4>
                        {s.arabic && <p className="font-arabic text-primary text-sm" dir="rtl">{s.arabic}</p>}
                        <p className="font-bangla text-muted-foreground text-sm">{s.bangla}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeModal === 'rakatTable' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 font-bangla text-primary">নামাজ</th>
                        <th className="text-center py-3 font-bangla text-primary">ফরজ</th>
                        <th className="text-center py-3 font-bangla text-primary">সুন্নত (আগে)</th>
                        <th className="text-center py-3 font-bangla text-primary">সুন্নত (পরে)</th>
                        <th className="text-center py-3 font-bangla text-primary">নফল</th>
                      </tr>
                    </thead>
                    <tbody>
                      {islamicInfoData.rakatTable.prayers.map(p => (
                        <tr key={p.name} className="border-b border-border/50">
                          <td className="py-3 font-bangla text-foreground">{p.name}</td>
                          <td className="text-center py-3 text-primary font-bold font-bangla">{p.farz}</td>
                          <td className="text-center py-3 text-muted-foreground font-bangla">{p.sunnatBefore}</td>
                          <td className="text-center py-3 text-muted-foreground font-bangla">{p.sunnatAfter}</td>
                          <td className="text-center py-3 text-muted-foreground font-bangla">{p.nafl}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeModal === 'wuduSteps' && (
                <div className="space-y-4">
                  {islamicInfoData.wuduSteps.steps.map(s => (
                    <div key={s.step} className="flex gap-3">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-bangla">{s.step}</span>
                      <div>
                        <h4 className="font-bangla font-semibold text-primary">{s.title}</h4>
                        <p className="font-bangla text-muted-foreground text-sm">{s.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeModal === 'prayerImportance' && (
                <div className="space-y-4">
                  {islamicInfoData.prayerImportance.points.map((p, i) => (
                    <div key={i} className="glass-card-static p-4 space-y-2">
                      {p.arabic && <p className="font-arabic text-primary text-lg" dir="rtl">{p.arabic}</p>}
                      <p className="font-bangla text-muted-foreground text-sm">{p.bangla}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeModal === 'ramadanInfo' && (
                <div className="space-y-4">
                  {islamicInfoData.ramadanInfo.sections.map(s => (
                    <div key={s.title} className="glass-card-static p-4 space-y-1">
                      <h4 className="font-bangla font-semibold text-primary">{s.title}</h4>
                      <p className="font-bangla text-muted-foreground text-sm">{s.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeModal === 'hijriCalendar' && (
                <div className="space-y-3">
                  {islamicInfoData.hijriCalendar.months.map(m => (
                    <div key={m.bangla} className="flex gap-3 items-start glass-card-static p-3">
                      <span className="font-arabic text-primary text-lg shrink-0" dir="rtl">{m.arabic}</span>
                      <div>
                        <h4 className="font-bangla font-semibold text-foreground">{m.bangla}</h4>
                        <p className="font-bangla text-muted-foreground text-xs">{m.significance}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default IslamicInfoPage;
