export interface Hadith {
  arabic: string;
  bangla: string;
  english: string;
  source: string;
  englishSource: string;
}

export const hadiths: Hadith[] = [
  { 
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ', 
    bangla: 'নিশ্চয়ই সমস্ত কাজ নিয়তের উপর নির্ভরশীল।', 
    english: 'Actions are but by intentions.',
    source: 'বুখারী ১',
    englishSource: 'Bukhari 1'
  },
  { 
    arabic: 'الصَّلاةُ خَيْرٌ مِنَ النَّوْمِ', 
    bangla: 'নামাজ ঘুমের চেয়ে উত্তম।', 
    english: 'Prayer is better than sleep.',
    source: 'আবু দাউদ ৫৩৪',
    englishSource: 'Abu Dawood 534'
  },
  { 
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', 
    bangla: 'তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি যে কোরআন শিখে ও শেখায়।', 
    english: 'The best among you is the one who learns the Quran and teaches it.',
    source: 'বুখারী ৫০২৭',
    englishSource: 'Bukhari 5027'
  },
  { 
    arabic: 'الطُّهُورُ شَطْرُ الإِيمَانِ', 
    bangla: 'পবিত্রতা ঈমানের অর্ধেক।', 
    english: 'Purity is half of faith.',
    source: 'মুসলিম ২২৩',
    englishSource: 'Muslim 223'
  },
  { 
    arabic: 'مَنْ صَلَّى الْفَجْرَ فَهُوَ فِي ذِمَّةِ اللَّهِ', 
    bangla: 'যে ব্যক্তি ফজরের নামাজ পড়বে, সে আল্লাহর জিম্মায় থাকবে।', 
    english: 'The one who performs the morning prayer is under the protection of Allah.',
    source: 'মুসলিম ৬৫৭',
    englishSource: 'Muslim 657'
  },
  { 
    arabic: 'الدُّعَاءُ هُوَ الْعِبَادَةُ', 
    bangla: 'দোয়াই হলো ইবাদত।', 
    english: 'Dua is the essence of worship.',
    source: 'তিরমিযী ৩৩৭২',
    englishSource: 'Tirmidhi 3372'
  },
  { 
    arabic: 'إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ', 
    bangla: 'নিশ্চয়ই আল্লাহ সুন্দর, তিনি সৌন্দর্য পছন্দ করেন।', 
    english: 'Indeed, Allah is beautiful and He loves beauty.',
    source: 'মুসলিম ৯১',
    englishSource: 'Muslim 91'
  },
  { 
    arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ', 
    bangla: 'তোমার ভাইয়ের সামনে তোমার হাসি একটি সদকা।', 
    english: 'Smiling in the face of your brother is a charity.',
    source: 'তিরমিযী ১৯৫৬',
    englishSource: 'Tirmidhi 1956'
  },
];

export interface Quote {
  bangla: string;
  english: string;
}

export const quotes: Quote[] = [
  { bangla: '"নামাজ মুমিনের মিরাজ।"', english: '"Prayer is the Mi\u0027raj of the believer."' },
  { bangla: '"ধৈর্য ঈমানের অর্ধেক।', english: '"Patience is half of faith."' },
  { bangla: '"জ্ঞান অর্জন করা প্রত্যেক মুসলিমের উপর ফরজ।"', english: '"Seeking knowledge is obligatory upon every Muslim."' },
  { bangla: '"আল্লাহর স্মরণেই অন্তর প্রশান্তি লাভ করে।"', english: '"Verily, in the remembrance of Allah do hearts find rest."' },
  { bangla: '"সবচেয়ে উত্তম সদকা হলো জ্ঞান বিতরণ করা।"', english: '"The best charity is the dissemination of knowledge."' },
  { bangla: '"যে ব্যক্তি আল্লাহকে ভয় করে, আল্লাহ তার তার জন্য পথ বের করে দেন।"', english: '"And whoever fears Allah - He will make for him a way out."' },
  { bangla: '"দুনিয়া মুমিনের জন্য কারাগার, কাফিরের জন্য জান্নাত।"', english: '"The world is a prison for the believer and a paradise for the disbeliever."' },
  { bangla: '"তোমরা সহজ করো, কঠিন করো না।"', english: '"Make things easy and do not make them difficult."' },
];
