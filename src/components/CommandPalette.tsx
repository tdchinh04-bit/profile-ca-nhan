import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  Globe,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Language, profileData } from '../data/profileData';

interface CommandPaletteProps {
  lang: Language;
  setLang: (lang: Language) => void;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onNotify: (msg: string) => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  lang,
  setLang,
  open,
  setOpen,
  onNotify,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setOpen]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const navGroup = lang === 'vi' ? 'Điều hướng' : 'Navigation';
    const actionGroup = lang === 'vi' ? 'Thao tác nhanh' : 'Quick Actions';
    const linkGroup = lang === 'vi' ? 'Liên kết' : 'Links';

    const scrollTo = (id: string) => {
      setOpen(false);
      const el = document.querySelector(id);
      el?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      {
        id: 'nav-about',
        label: profileData.nav.about[lang],
        group: navGroup,
        hint: '#about',
        icon: <ArrowRight className="w-4 h-4 text-cyan-400" />,
        run: () => scrollTo('#about'),
      },
      {
        id: 'nav-skills',
        label: profileData.nav.skills[lang],
        group: navGroup,
        hint: '#skills',
        icon: <ArrowRight className="w-4 h-4 text-cyan-400" />,
        run: () => scrollTo('#skills'),
      },
      {
        id: 'nav-projects',
        label: profileData.nav.projects[lang],
        group: navGroup,
        hint: '#projects',
        icon: <ArrowRight className="w-4 h-4 text-cyan-400" />,
        run: () => scrollTo('#projects'),
      },
      {
        id: 'nav-experience',
        label: profileData.nav.experience[lang],
        group: navGroup,
        hint: '#experience',
        icon: <ArrowRight className="w-4 h-4 text-cyan-400" />,
        run: () => scrollTo('#experience'),
      },
      {
        id: 'nav-contact',
        label: profileData.nav.contact[lang],
        group: navGroup,
        hint: '#contact',
        icon: <ArrowRight className="w-4 h-4 text-cyan-400" />,
        run: () => scrollTo('#contact'),
      },
      {
        id: 'act-copy-email',
        label:
          lang === 'vi'
            ? `Sao chép Email (${profileData.personal.email})`
            : `Copy Email (${profileData.personal.email})`,
        group: actionGroup,
        hint: 'Clipboard',
        icon: <Copy className="w-4 h-4 text-indigo-400" />,
        run: async () => {
          setOpen(false);
          try {
            await navigator.clipboard.writeText(profileData.personal.email);
            onNotify(profileData.hero.copiedNotice[lang]);
          } catch {
            onNotify(profileData.personal.email);
          }
        },
      },
      {
        id: 'act-lang',
        label:
          lang === 'vi'
            ? 'Chuyển ngôn ngữ sang English (EN)'
            : 'Switch language to Tiếng Việt (VI)',
        group: actionGroup,
        hint: lang === 'vi' ? 'VI → EN' : 'EN → VI',
        icon: <Globe className="w-4 h-4 text-emerald-400" />,
        run: () => {
          setLang(lang === 'vi' ? 'en' : 'vi');
          setOpen(false);
        },
      },
      {
        id: 'link-bep1979',
        label: 'Bếp 1979 — Live Website',
        group: linkGroup,
        hint: 'food-shop-b0p.pages.dev',
        icon: <ExternalLink className="w-4 h-4 text-amber-300" />,
        run: () => {
          setOpen(false);
          window.open('https://food-shop-b0p.pages.dev', '_blank', 'noreferrer');
        },
      },
      {
        id: 'link-fb',
        label: 'Facebook — facebook.com/hnihccud',
        group: linkGroup,
        hint: 'External',
        icon: <ExternalLink className="w-4 h-4 text-blue-400" />,
        run: () => {
          setOpen(false);
          window.open(profileData.personal.socials.facebook, '_blank', 'noreferrer');
        },
      },
      {
        id: 'link-tiktok',
        label: 'TikTok — @hnihc_cud',
        group: linkGroup,
        hint: 'External',
        icon: <ExternalLink className="w-4 h-4 text-cyan-300" />,
        run: () => {
          setOpen(false);
          window.open(profileData.personal.socials.tiktok, '_blank', 'noreferrer');
        },
      },
    ];
  }, [lang, onNotify, setLang, setOpen]);

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-md animate-fade-up"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-[#0e111b]/95 border border-white/15 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.9)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'vi'
                ? 'Tìm mục điều hướng, email, liên kết...'
                : 'Search sections, actions, links...'
            }
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white cursor-pointer"
            aria-label="Close Command Palette"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2.5 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              {lang === 'vi' ? 'Không tìm thấy lệnh phù hợp.' : 'No matching commands found.'}
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.run}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left hover:bg-white/[0.07] transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.06] shrink-0">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-100 group-hover:text-white truncate">
                      {item.label}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      {item.group}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-slate-500 group-hover:text-cyan-300 shrink-0">
                  {item.hint}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer Hint */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/[0.08] bg-black/25 text-[11px] font-mono text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            Command Palette
          </span>
          <span>ESC {lang === 'vi' ? 'để đóng' : 'to close'}</span>
        </div>
      </div>
    </div>
  );
};
