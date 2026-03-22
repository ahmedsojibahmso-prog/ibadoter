const Footer = () => {
  return (
    <footer className="border-t border-primary/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm">
            ☪️
          </div>
          <span className="font-bangla font-bold text-primary text-lg">ইবাদতের সাথী</span>
        </div>
        <p className="font-bangla text-muted-foreground text-sm">
          সঠিক সময়ে ইবাদত করুন • আল্লাহর সন্তুষ্টি অর্জন করুন
        </p>
        <p className="font-arabic text-primary text-lg" dir="rtl">
          إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا
        </p>
        <p className="text-muted-foreground text-xs font-english">
          © 2026 Ibadoter Sathi | Made with ❤️ by Jarif
        </p>
      </div>
    </footer>
  );
};

export default Footer;
