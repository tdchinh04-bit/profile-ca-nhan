import React, { useState } from 'react';
import { Award, Layers } from 'lucide-react';
import { Language, profileData } from '../data/profileData';
import { BentoCard } from './BentoCard';
import { Reveal } from './Reveal';

interface TechStackProps {
  lang: Language;
}

export const TechStack: React.FC<TechStackProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredItems =
    activeCategory === 'all'
      ? profileData.skills.items
      : profileData.skills.items.filter((item) => item.category === activeCategory);

  const marqueeNames = profileData.skills.items.map((i) => i.name);

  const getCategoryLabel = (catId: string) => {
    const match = profileData.skills.categories.find((c) => c.id === catId);
    return match ? match.label[lang] : catId;
  };

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header + Filter row */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
              {profileData.skills.sectionLabel[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {profileData.skills.sectionTitle[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              {profileData.skills.sectionDesc[lang]}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {profileData.skills.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-indigo-500 text-white shadow-[0_0_20px_-4px_rgba(99,102,241,0.6)]'
                    : 'bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/[0.07]'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>
        </div>
        </Reveal>

        {/* Tech Grid */}
        <Reveal delay={100}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredItems.map((tech) => (
            <BentoCard
              key={tech.name}
              className="p-5 group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${tech.accent} border border-white/10 flex items-center justify-center text-white shrink-0`}
                >
                  <Layers className="w-4 h-4 opacity-90" />
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] font-mono text-[11px] text-slate-300">
                  {tech.level[lang]}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-white mt-4 group-hover:text-cyan-200 transition-colors">
                {tech.name}
              </h3>
              <p className="font-mono text-xs text-slate-400 mt-1">
                {getCategoryLabel(tech.category)}
              </p>
            </BentoCard>
          ))}
        </div>
        </Reveal>

        {/* Certifications & Language Bento Strip */}
        <Reveal delay={150}>
        <div className="mt-12">
          <div className="flex items-center gap-2.5 mb-5">
            <Award className="w-4 h-4 text-cyan-400" />
            <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
              {profileData.skills.certificationsTitle[lang]}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profileData.skills.certifications.map((cert, idx) => (
              <BentoCard
                key={idx}
                className="p-6 flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${cert.accent} border border-white/10 flex items-center justify-center text-cyan-200 shrink-0`}
                    >
                      <Award className="w-4 h-4" />
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/25 font-mono text-[11px] text-emerald-300">
                      {cert.badge[lang]}
                    </span>
                  </div>
                  <h4 className="font-display text-base sm:text-lg font-semibold text-white leading-snug group-hover:text-cyan-200 transition-colors">
                    {cert.title[lang]}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                    {cert.subtitle[lang]}
                  </p>
                </div>
              </BentoCard>
            ))}
          </div>
        </div>
        </Reveal>

        {/* Subtle infinite marquee strip */}
        <div className="mt-10 relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] py-3.5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee gap-6 items-center">
            {[...marqueeNames, ...marqueeNames].map((name, idx) => (
              <div
                key={`${name}-${idx}`}
                className="flex items-center gap-6 px-3 font-mono text-xs text-slate-400 whitespace-nowrap"
              >
                <span className="hover:text-white transition-colors">{name}</span>
                <span className="h-1 w-1 rounded-full bg-indigo-400/60" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
