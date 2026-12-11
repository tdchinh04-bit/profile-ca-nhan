import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Language, profileData } from '../data/profileData';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="border-t border-white/[0.07] py-10 px-4 sm:px-6 bg-[#06070b]">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <span className="font-display font-semibold text-slate-200">
            © {new Date().getFullYear()} {profileData.personal.name}
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span>{profileData.footer.builtWith[lang]}</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-colors font-mono"
        >
          <span>{profileData.footer.backToTop[lang]}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
};
