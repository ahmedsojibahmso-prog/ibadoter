export interface Dua {
  name: string;
  englishName: string;
  arabic: string;
  transliteration: string;
  englishTransliteration: string;
  banglaTranslation: string;
  englishTranslation: string;
  source: string;
  englishSource: string;
}

export interface DuaCategory {
  id: string;
  name: string;
  englishName: string;
  icon: string;
  duas: Dua[];
}

export const duaCategories: DuaCategory[] = [
  {
    id: 'morning',
    name: 'সকালের দোয়া',
    englishName: 'Morning Dua',
    icon: '🌅',
    duas: [
      {
        name: 'ঘুম থেকে উঠার দোয়া',
        englishName: 'Dua After Waking Up',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        transliteration: 'আলহামদুলিল্লহিল্লাযী আহ্‌ইয়ানা বাদা মা আমাতানা ওয়া ইলাইহিন নুশূর',
        englishTransliteration: 'Alhamdu lillahil-ladhi ahyana ba\u0027da ma amatana wa-ilayhin-nushur',
        banglaTranslation: 'সমস্ত প্রশংসা আল্লাহর জন্য যিনি আমাদের মৃত্যুর পর জীবিত করেছেন এবং তাঁরই কাছে ফিরে যেতে হবে।',
        englishTranslation: 'All praise is to Allah who gave us life after our death and to Him is the resurrection.',
        source: 'সহীহ বুখারী: ৬৩১৪',
        englishSource: 'Sahih Bukhari: 6314',
      },
      {
        name: 'সকালের যিকির',
        englishName: 'Morning Remembrance',
        arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
        transliteration: 'আসবাহনা ওয়া আসবাহাল মুলকু লিল্লাহি ওয়াল হামদু লিল্লাহ',
        englishTransliteration: 'Asbahna wa-asbahal-mulku lillahi walhamdu lillah',
        banglaTranslation: 'আমরা সকালে উপনীত হলাম এবং সমস্ত রাজত্ব আল্লাহর জন্য এবং সমস্ত প্রশংসা আল্লাহর জন্য।',
        englishTranslation: 'We have reached the morning and at this very time the entire Kingdom belongs to Allah and all praise be to Allah.',
        source: 'সহীহ মুসলিম: ২৭২৩',
        englishSource: 'Sahih Muslim: 2723',
      },
    ],
  },
  {
    id: 'sleep',
    name: 'ঘুমানোর দোয়া',
    englishName: 'Sleeping Dua',
    icon: '😴',
    duas: [
      {
        name: 'ঘুমানোর আগের দোয়া',
        englishName: 'Dua Before Sleeping',
        arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        transliteration: 'বিসমিকাল্লাহুম্মা আমুতু ওয়া আহইয়া',
        englishTransliteration: 'Bismika Allahumma amutu wa-ahya',
        banglaTranslation: 'হে আল্লাহ! তোমার নামে মরি এবং জীবিত হই।',
        englishTranslation: 'In Your name, O Allah, I die and I live.',
        source: 'সহীহ বুখারী: ৬৩২৪',
        englishSource: 'Sahih Bukhari: 6324',
      },
    ],
  },
  {
    id: 'food',
    name: 'খাওয়ার দোয়া',
    englishName: 'Eating Dua',
    icon: '🍽️',
    duas: [
      {
        name: 'খাওয়ার শুরুতে দোয়া',
        englishName: 'Dua Before Eating',
        arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
        transliteration: 'বিসমিল্লাহি ওয়া আলা বারাকাতিল্লাহ',
        englishTransliteration: 'Bismillahi wa \u0027ala barakatillah',
        banglaTranslation: 'আল্লাহর নামে এবং আল্লাহর বরকতে শুরু করছি।',
        englishTranslation: 'In the name of Allah and with the blessings of Allah.',
        source: 'আবু দাউদ: ৩৭৬৭',
        englishSource: 'Abu Dawood: 3767',
      },
    ],
  },
  {
    id: 'daily',
    name: 'দৈনিক দোয়া',
    englishName: 'Daily Dua',
    icon: '📿',
    duas: [
      {
        name: 'ঘর থেকে বের হওয়ার দোয়া',
        englishName: 'Dua When Leaving Home',
        arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        transliteration: 'বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহি লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ',
        englishTransliteration: 'Bismillahi tawakkaltu \u0027alallah, la hawla wala quwwata illa billah',
        banglaTranslation: 'আল্লাহর নামে বের হচ্ছি, আল্লাহর উপর ভরসা করছি। আল্লাহর সাহায্য ছাড়া কোনো উপায় নেই।',
        englishTranslation: 'In the name of Allah, I place my trust in Allah. There is no might nor power except with Allah.',
        source: 'আবু দাউদ: ৫০৯৫',
        englishSource: 'Abu Dawood: 5095',
      },
    ],
  },
  {
    id: 'travel',
    name: 'সফরের দোয়া',
    englishName: 'Travel Dua',
    icon: '✈️',
    duas: [
      {
        name: 'সফরের দোয়া',
        englishName: 'Dua for Travel',
        arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ',
        transliteration: 'সুবহানাল্লাযী সাখখারা লানা হাযা ওয়া মা কুন্না লাহু মুকরিনীন',
        englishTransliteration: 'Subhanal-ladhi sakhkhara lana hadha wa-ma kunna lahu muqrinin',
        banglaTranslation: 'পবিত্র সেই সত্তা যিনি এটিকে আমাদের বশীভূত করে দিয়েছেন, অথচ আমরা একে বশীভূত করতে সক্ষম ছিলাম না।',
        englishTranslation: 'Glory is to Him Who has subjected this to us, and we were not able to do it ourselves.',
        source: 'সূরা যুখরুফ: ১৩',
        englishSource: 'Surah Az-Zukhruf: 13',
      },
    ],
  },
  {
    id: 'prayer',
    name: 'নামাজের দোয়া',
    englishName: 'Prayer Dua',
    icon: '🕌',
    duas: [
      {
        name: 'সানা (নামাজের শুরুতে)',
        englishName: 'Sana (Start of Prayer)',
        arabic: 'سُبْحَانَكَ اللَّهُمَّ وَবিِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
        transliteration: 'সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা ওয়া তাবারাকাসমুকা ওয়া তাআলা জাদ্দুকা ওয়া লা ইলাহা গাইরুক',
        englishTransliteration: 'Subhanakal-lahumma wa-bihamdika, watabarakasmuka wata\u0027ala jadduka, wala ilaha ghayruk',
        banglaTranslation: 'হে আল্লাহ! তুমি পবিত্র, তোমার প্রশংসাসহ, তোমার নাম বরকতময়, তোমার মর্যাদা সুউচ্চ, তুমি ছাড়া কোনো ইলাহ নেই।',
        englishTranslation: 'Glory be to You, O Allah, and all praise is due to You, and blessed is Your name and high is Your majesty, and there is no deity besides You.',
        source: 'তিরমিযী: ২৪২',
        englishSource: 'Tirmidhi: 242',
      },
    ],
  },
];
