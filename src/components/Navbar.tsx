import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '@/context/AppContext';
import { Menu, X, Sun, Moon, Globe, Home, BookOpen, Heart, MessageSquare } from 'lucide-react';

const Navbar = () => {
  const { theme, setTheme, language, setLanguage, t } = useAppContext();

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/quran', label: t.nav.quran },
    { path: '/dua', label: t.nav.dua },
    { path: '/info', label: t.nav.hadith },
    { path: '/settings', label: t.nav.settings },
  ];
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'dark:bg-[#1a110a]/95 bg-[#fcf8ef]/95 dark:border-[#a87b33]/20 border-[#d9b663]/30 shadow-xl' 
          : 'dark:bg-[#1a110a]/90 bg-[#fcf8ef]/90 dark:border-[#a87b33]/10 border-[#d9b663]/20'
      } border-b backdrop-blur-md badge`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <img 
                src="/android-chrome-192x192.png" 
                alt="Logo" 
                className="w-10 h-10 object-contain dark:drop-shadow-[0_0_8px_rgba(212,160,23,0.4)] transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="hidden sm:block">
              <div className="font-bangla font-bold dark:text-[#f1c40f] text-[#8b5f0f] text-lg leading-tight tracking-tight">{t.nav.title}</div>
              <div className="font-bangla dark:text-[#f3e5ab] text-[#5f3b07] text-[11px] leading-tight mt-0.5 opacity-60">{t.nav.subtitle}</div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-6 py-2 font-bangla text-[16px] font-bold transition-all duration-300 group flex items-center h-16 ${
                    isActive
                      ? 'text-[#d4a017]'
                      : 'dark:text-white/80 text-[#3f2a10] hover:text-[#d4a017]'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <div className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#d4a017] shadow-[0_0_15px_#d4a017] z-20 transition-all duration-300 ${
                    isActive 
                      ? 'opacity-100 scale-x-100' 
                      : 'opacity-0 scale-x-50 group-hover:opacity-60 group-hover:scale-x-100'
                  }`} />
                  <div className={`absolute inset-0 dark:bg-white/5 bg-[#d4a017]/5 transition-all duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`} />
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
              className="relative px-5 py-2 rounded-full dark:bg-[#d4a017]/10 bg-[#fdf3de] border border-[#d4a017]/30 hover:bg-[#d4a017]/20 transition-all flex items-center gap-2 group overflow-hidden"
              title={t.common.switch}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4a017]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <Globe size={16} className={`text-[#d4a017] transition-transform duration-500 ${language === 'en' ? 'rotate-180' : 'rotate-0'}`} />
              <span className="text-[13px] font-bold font-english uppercase tracking-widest text-[#d4a017]">
                {language === 'bn' ? 'EN' : 'BN'}
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-10 h-10 rounded-full dark:bg-[#d4a017]/10 bg-[#fdf3de] border border-[#d4a017]/30 hover:bg-[#d4a017]/20 transition-all flex items-center justify-center group"
              title={t.common.theme}
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                {theme === 'dark' ? (
                  <Sun size={18} className="text-[#d4a017] animate-fade-in" />
                ) : (
                  <Moon size={18} className="text-[#d4a017] animate-fade-in" />
                )}
              </div>
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-xl border border-[#a87b33]/40 text-[#f1c40f] hover:bg-[#a87b33]/10 transition-all duration-300"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden dark:bg-[#1a110a] bg-[#fcf8ef] border-t dark:border-[#a87b33]/20 border-[#d9b663]/30 py-4 px-4 space-y-2 shadow-2xl animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl font-bangla text-base transition-all ${
                  isActive
                    ? 'bg-[#d4a017] text-white font-bold'
                    : 'dark:text-white/70 text-[#3f2a10] hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
