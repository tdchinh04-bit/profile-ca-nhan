import React from 'react';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { Language, profileData } from '../data/profileData';
import { BentoCard } from './BentoCard';
import { Reveal } from './Reveal';

interface ExperienceProps {
  lang: Language;
}

export const Experience: React.FC<ExperienceProps> = ({ lang }) => {
  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal>
          <div className="mb-10 sm:mb-12 space-y-2.5">
            <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
              {profileData.experience.sectionLabel[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {profileData.experience.sectionTitle[lang]}
            </h2>
          </div>
        </Reveal>

        {/* Timeline List */}
        <Reveal delay={100}>
        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-7 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-cyan-400/30 before:to-transparent">
          {profileData.experience.items.map((item) => {
            const isWork = item.type === 'work';
            return (
              <div key={item.id} className="relative md:pl-20">
                {/* Timeline Node */}
                <div
                  className={`hidden md:flex absolute left-3 top-7 h-8 w-8 rounded-xl items-center justify-center border shadow-lg ${
                    isWork
                      ? 'bg-indigo-500/15 border-indigo-400/40 text-indigo-300 shadow-indigo-500/20'
                      : 'bg-cyan-500/15 border-cyan-400/40 text-cyan-300 shadow-cyan-500/20'
                  }`}
                >
                  {isWork ? (
                    <Briefcase className="w-4 h-4" />
                  ) : (
                    <GraduationCap className="w-4 h-4" />
                  )}
                </div>

                <BentoCard className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {item.role[lang]}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2.5 mt-1 text-sm">
                        <span className="font-semibold text-indigo-300">
                          {item.company}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="inline-flex items-center gap-1 text-slate-400 text-xs">
                          <MapPin className="w-3.5 h-3.5" />
                          {item.location[lang]}
                        </span>
                      </div>
                    </div>

                    <span className="self-start sm:self-auto px-3 py-1 rounded-xl bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-cyan-300 whitespace-nowrap">
                      {item.period[lang]}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
                    {item.summary[lang]}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {item.highlights[lang].map((hl, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-300/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] font-mono text-[11px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </BentoCard>
              </div>
            );
          })}
        </div>
        </Reveal>
      </div>
    </section>
  );
};
