import React, { useEffect, useState } from 'react';
import { Clock, Code2, Compass, Cpu, Quote, Terminal as TerminalIcon } from 'lucide-react';
import { Language, profileData } from '../data/profileData';
import { BentoCard } from './BentoCard';
import { Reveal } from './Reveal';

interface BentoAboutProps {
  lang: Language;
}

export const BentoAbout: React.FC<BentoAboutProps> = ({ lang }) => {
  const [timeStr, setTimeStr] = useState('');
  const [activeCmdIdx, setActiveCmdIdx] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: profileData.personal.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr('--:--:--');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const commands = profileData.about.terminal.commands;

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal>
          <div className="mb-10 sm:mb-12 space-y-2.5">
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              {profileData.about.sectionLabel[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {profileData.about.sectionTitle[lang]}
            </h2>
          </div>
        </Reveal>

        {/* 12-column Asymmetric Bento Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Bio & Craftsmanship (7 cols) */}
          <BentoCard className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-xs font-mono mb-5">
                <Code2 className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Hồ sơ kỹ thuật' : 'Engineering Profile'}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-white leading-snug mb-4">
                {profileData.about.bioTitle[lang]}
              </h3>
              <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                {profileData.about.bioText[lang]}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.07] grid grid-cols-3 gap-4">
              {profileData.about.stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{stat.label[lang]}</div>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Card 2: Interactive Terminal Card (5 cols) */}
          <BentoCard className="md:col-span-5 p-6 flex flex-col justify-between bg-[#090b12]/90">
            <div>
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="w-4 h-4 text-cyan-400" />
                  <span className="font-mono text-xs text-slate-400">
                    {profileData.about.terminal.title}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                  zsh
                </span>
              </div>

              {/* Command selector tabs */}
              <div className="flex flex-wrap gap-2 mb-4">
                {commands.map((item, idx) => (
                  <button
                    key={item.cmd}
                    onClick={() => setActiveCmdIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                      activeCmdIdx === idx
                        ? 'bg-indigo-500/20 border border-indigo-400/40 text-indigo-200'
                        : 'bg-white/[0.03] border border-white/[0.06] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    $ {item.cmd}
                  </button>
                ))}
              </div>

              {/* Terminal Output */}
              <div className="rounded-2xl bg-black/45 border border-white/[0.06] p-4 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[120px]">
                <div className="text-slate-500 mb-2">
                  <span className="text-emerald-400">➜</span>{' '}
                  <span className="text-cyan-400">~</span> {commands[activeCmdIdx].cmd}
                </div>
                <p className="text-slate-200">{commands[activeCmdIdx].output[lang]}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>{lang === 'vi' ? 'Nhấp lệnh để xem nhanh' : 'Click a command to inspect'}</span>
              <span>UTF-8</span>
            </div>
          </BentoCard>

          {/* Card 3: Live Location & Timezone (4 cols) */}
          <BentoCard className="md:col-span-4 p-6 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-300">
                <Clock className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs text-slate-400">UTC +07:00</span>
            </div>

            <div className="my-6">
              <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                {timeStr || '15:43:00'}
              </div>
              <p className="text-sm text-slate-400 mt-1.5">
                {profileData.personal.location[lang]}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-300/90 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>
                {lang === 'vi'
                  ? 'Phản hồi nhanh trong giờ làm việc'
                  : 'Fast response during local hours'}
              </span>
            </div>
          </BentoCard>

          {/* Card 4: Current Focus (4 cols) */}
          <BentoCard className="md:col-span-4 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-300">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {profileData.about.focusCard.title[lang]}
                </h3>
              </div>
              <ul className="space-y-3">
                {profileData.about.focusCard.items[lang].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BentoCard>

          {/* Card 5: Philosophy Quote (4 cols) */}
          <BentoCard className="md:col-span-4 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-400/20 text-amber-300">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {profileData.about.philosophyCard.title[lang]}
                </h3>
              </div>
              <Quote className="w-5 h-5 text-slate-600" />
            </div>

            <blockquote className="text-sm sm:text-[15px] text-slate-200/95 leading-relaxed italic">
              {profileData.about.philosophyCard.quote[lang]}
            </blockquote>

            <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Clean Code</span>
              <span>•</span>
              <span>Craft</span>
              <span>•</span>
              <span>Velocity</span>
            </div>
          </BentoCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
