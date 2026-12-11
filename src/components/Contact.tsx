import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { Language, profileData } from '../data/profileData';
import { BentoCard } from './BentoCard';
import { FacebookIcon, TikTokIcon } from './SocialIcons';
import { Reveal } from './Reveal';

interface ContactProps {
  lang: Language;
  onNotify: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ lang, onNotify }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.personal.email);
      setCopied(true);
      onNotify(profileData.hero.copiedNotice[lang]);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(profileData.personal.email);
    }
  };

  const socialCards = [
    {
      name: 'Facebook',
      handle: 'facebook.com/hnihccud',
      href: profileData.personal.socials.facebook,
      icon: FacebookIcon,
      accent: 'from-blue-500/20 to-indigo-500/20',
    },
    {
      name: 'TikTok',
      handle: '@hnihc_cud',
      href: profileData.personal.socials.tiktok,
      icon: TikTokIcon,
      accent: 'from-cyan-500/20 to-rose-500/20',
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <Reveal>
          <div className="mb-10 sm:mb-12 space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              {profileData.contact.sectionLabel[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {profileData.contact.sectionTitle[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              {profileData.contact.sectionDesc[lang]}
            </p>
          </div>
        </Reveal>

        {/* 12-col Balanced Bento Contact Row */}
        <Reveal delay={100}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* Direct Email Card (6 cols) */}
          <BentoCard className="md:col-span-2 lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="p-3 rounded-2xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {profileData.contact.directTitle[lang]}
                </h3>
                <p className="text-xs text-slate-400">
                  {lang === 'vi'
                    ? 'Liên hệ trực tiếp qua Email'
                    : 'Reach out directly via Email'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <a
                href={`mailto:${profileData.personal.email}`}
                className="font-mono text-sm sm:text-base text-cyan-300 hover:text-cyan-200 truncate"
              >
                {profileData.personal.email}
              </a>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{profileData.contact.copiedBtn[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-300" />
                      <span>{profileData.contact.copyBtn[lang]}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profileData.personal.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-xs font-semibold text-white transition-colors"
                >
                  <span>{lang === 'vi' ? 'Gửi Mail' : 'Email Me'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </BentoCard>

          {/* Social Cards (3 + 3 cols) */}
          {socialCards.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="lg:col-span-3 block"
              >
                <BentoCard className="h-full p-6 flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`p-3 rounded-2xl bg-gradient-to-br ${social.accent} border border-white/10 text-slate-100 group-hover:text-cyan-300 transition-colors`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-sm text-slate-500 group-hover:text-white transition-colors">
                      ↗
                    </span>
                  </div>

                  <div>
                    <div className="font-display text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                      {social.name}
                    </div>
                    <div className="font-mono text-xs text-slate-400 mt-1 truncate">
                      {social.handle}
                    </div>
                  </div>
                </BentoCard>
              </a>
            );
          })}
        </div>
        </Reveal>
      </div>
    </section>
  );
};
