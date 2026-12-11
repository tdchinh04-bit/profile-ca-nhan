import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  MapPin,
  Sparkles,
  ArrowDown,
} from 'lucide-react';
import { Language, profileData } from '../data/profileData';
import { BentoCard } from './BentoCard';
import { FacebookIcon, TikTokIcon } from './SocialIcons';
import { NetworkBackground } from './NetworkBackground';

interface HeroProps {
  lang: Language;
  onNotify: (msg: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onNotify }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState(false);

  const roles = profileData.personal.roles[lang];

  useEffect(() => {
    setTypedText('');
    setIsDeleting(false);
    setRoleIndex(0);
  }, [lang]);

  useEffect(() => {
    const currentRole = roles[roleIndex] ?? '';
    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && typedText === currentRole) {
      delay = 2000;
    } else if (isDeleting && typedText === '') {
      delay = 250;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [isDeleting, roleIndex, roles, typedText]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.personal.email);
      setCopied(true);
      onNotify(profileData.hero.copiedNotice[lang]);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(profileData.personal.email);
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-indigo-600/20 blur-[130px] animate-pulse-glow" />
        <div
          className="absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[120px] animate-pulse-glow"
          style={{ animationDelay: '2.5s' }}
        />
        <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_78%)]" />
        <NetworkBackground />
      </div>

      <div className="relative mx-auto max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-7 animate-fade-up">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-200">
                {profileData.personal.availability[lang]}
              </span>
            </div>

            {/* Name & Rotating Role */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-sm font-mono text-indigo-300">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>{profileData.personal.name}</span>
                <span className="text-slate-600">•</span>
                <span className="text-cyan-300 inline-flex items-center min-h-[1.25rem]">
                  {typedText}
                  <span className="ml-0.5 inline-block w-[2px] h-4 bg-cyan-300 animate-cursor-blink" />
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-gradient">
                {profileData.personal.headline[lang]}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl">
              {profileData.personal.subheadline[lang]}
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white font-semibold text-sm shadow-[0_10px_30px_-8px_rgba(99,102,241,0.7)] transition-all hover:-translate-y-0.5"
              >
                {profileData.hero.ctaPrimary[lang]}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-100 font-medium text-sm transition-all hover:-translate-y-0.5"
              >
                {profileData.hero.ctaSecondary[lang]}
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white font-mono text-xs transition-all cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
                {profileData.hero.ctaCopyEmail[lang]}
              </button>
            </div>

            {/* Social quick links */}
            <div className="flex items-center gap-4 pt-2 text-slate-400">
              <span className="flex items-center gap-1.5 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {profileData.personal.location[lang]}
              </span>
              <span className="h-3.5 w-px bg-white/10" />
              <div className="flex items-center gap-2.5">
                <a
                  href={profileData.personal.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.06] text-slate-300 hover:text-white transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={profileData.personal.socials.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.06] text-slate-300 hover:text-white transition-colors"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Profile Glass Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md animate-float-slow group/card">
              {/* Ambient glowing halo behind card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[1.85rem] bg-gradient-to-tr from-indigo-500/30 via-cyan-400/20 to-violet-500/30 opacity-60 blur-xl transition-opacity duration-500 group-hover/card:opacity-95"
              />

              <BentoCard tilt className="relative w-full p-5 sm:p-6">
                {/* Top window chrome */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 transition-transform group-hover/card:scale-110" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 transition-transform delay-75 group-hover/card:scale-110" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 transition-transform delay-150 group-hover/card:scale-110" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] group-hover/card:border-cyan-400/30 group-hover/card:text-cyan-200 transition-colors">
                    profile.card.tsx
                  </span>
                </div>

                {/* Avatar Frame with Scanline + Shimmer + HUD Corners */}
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[#0b0d15] mb-5 group">
                  <img
                    src={profileData.personal.avatar}
                    alt={profileData.personal.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Subtle glass diagonal shimmer on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                  />

                  {/* Subtle cyber scan beam */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.65)] animate-scan-beam"
                  />

                  {/* HUD Corner Brackets */}
                  <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-cyan-400/50 rounded-tl-sm opacity-60 group-hover:opacity-100 transition-opacity" />
                  <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-cyan-400/50 rounded-tr-sm opacity-60 group-hover:opacity-100 transition-opacity" />
                  <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-indigo-400/50 rounded-bl-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-indigo-400/50 rounded-br-sm opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080d] via-[#07080d]/65 to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
                    <div>
                      <p className="font-display text-lg font-bold text-white leading-tight">
                        {profileData.personal.name}
                      </p>
                      <p className="font-mono text-xs text-cyan-300">
                        {profileData.personal.handle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[11px] font-medium backdrop-blur-md">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                      </span>
                      ONLINE
                    </span>
                  </div>
                </div>

                {/* Mini Quick Metrics Row */}
                <div className="grid grid-cols-3 gap-2.5">
                  {profileData.about.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-cyan-400/30 p-3 text-center transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div className="font-display text-xl font-bold text-white">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                        {stat.label[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </BentoCard>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hidden lg:flex justify-center mt-12">
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-300 transition-colors"
          >
            <span>{profileData.hero.scrollHint[lang]}</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
