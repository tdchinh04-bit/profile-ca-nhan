import React, { useEffect, useState } from 'react';
import { Globe, Menu, Search, Terminal, X } from 'lucide-react';
import { Language, profileData } from '../data/profileData';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onOpenCommand: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, onOpenCommand }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#about', label: profileData.nav.about[lang] },
    { href: '#skills', label: profileData.nav.skills[lang] },
    { href: '#projects', label: profileData.nav.projects[lang] },
    { href: '#experience', label: profileData.nav.experience[lang] },
    { href: '#contact', label: profileData.nav.contact[lang] },
  ];

  const toggleLanguage = () => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        className={`pointer-events-auto mx-auto max-w-5xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-[#0c0e16]/80 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)] py-2.5 px-4 sm:px-5'
            : 'bg-[#0c0e16]/45 backdrop-blur-md border border-white/[0.06] py-3 px-4 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-indigo-400/30 text-indigo-300 group-hover:border-indigo-400/60 group-hover:scale-105 transition-all">
              <Terminal className="w-4 h-4" />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                {profileData.personal.shortName}
              </span>
              <span className="font-mono text-[10px] text-slate-400 leading-none">
                {profileData.personal.handle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Controls: Command Palette + Language Switch + Availability Dot */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommand}
              aria-label="Open Command Palette"
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="px-1.5 py-0.5 rounded bg-white/[0.06] text-[10px] text-slate-400">
                Ctrl K
              </span>
            </button>

            <button
              onClick={toggleLanguage}
              aria-label="Toggle Language"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono font-medium text-slate-200 transition-all cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span className={lang === 'vi' ? 'text-white font-semibold' : 'text-slate-400'}>
                VI
              </span>
              <span className="text-slate-600">/</span>
              <span className={lang === 'en' ? 'text-white font-semibold' : 'text-slate-400'}>
                EN
              </span>
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold shadow-[0_0_20px_-4px_rgba(99,102,241,0.65)] transition-all"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {lang === 'vi' ? 'Kết nối' : 'Hire Me'}
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};
