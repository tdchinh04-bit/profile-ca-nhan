import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { Language, ProjectItem, profileData } from '../data/profileData';
import { BentoCard } from './BentoCard';
import { Reveal } from './Reveal';

interface ProjectsProps {
  lang: Language;
}

export const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === 'all'
      ? profileData.projects.items
      : profileData.projects.items.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        {/* Header & Filter */}
        <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              {profileData.projects.sectionLabel[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {profileData.projects.sectionTitle[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              {profileData.projects.sectionDesc[lang]}
            </p>
          </div>

          {profileData.projects.filters.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {profileData.projects.filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    filter === f.id
                      ? 'bg-cyan-500 text-slate-950 font-semibold shadow-[0_0_20px_-4px_rgba(6,182,212,0.7)]'
                      : 'bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/[0.07]'
                  }`}
                >
                  {f.label[lang]}
                </button>
              ))}
            </div>
          )}
        </div>
        </Reveal>

        {/* Projects Bento Grid */}
        <Reveal delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
            const isHeroProject =
              project.featured &&
              filter === 'all' &&
              idx === 0 &&
              filteredProjects.length % 2 === 1;
            return (
              <BentoCard
                tilt
                key={project.id}
                className={`overflow-hidden flex flex-col justify-between group ${
                  isHeroProject ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Image Preview */}
                <div
                  className={`relative overflow-hidden bg-[#0b0d16] ${
                    isHeroProject
                      ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e16] via-transparent to-black/20 opacity-80" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[11px] text-cyan-300">
                      {project.categoryLabel[lang]}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[11px] text-slate-300">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between ${
                    isHeroProject ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-slate-300/90 mt-2.5 leading-relaxed">
                      {project.tagline[lang]}
                    </p>

                    {/* Mini Metrics */}
                    <div className="grid grid-cols-3 gap-2.5 my-5">
                      {project.metrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-2.5"
                        >
                          <div className="font-display text-base sm:text-lg font-bold text-white">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                            {m.label[lang]}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] font-mono text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.07]">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-indigo-200 transition-colors cursor-pointer"
                    >
                      <span>{profileData.projects.viewDetails[lang]}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="GitHub Repository"
                          className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.06] text-slate-300 hover:text-white transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Live Demo"
                          className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.06] text-slate-300 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </BentoCard>
            );
          })}
        </div>
        </Reveal>
      </div>

      {/* Case Study Glass Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-up"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0e111b] border border-white/15 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 font-mono text-xs text-indigo-300 mb-3">
              {selectedProject.categoryLabel[lang]} • {selectedProject.year}
            </span>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              {selectedProject.title}
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              {selectedProject.description[lang]}
            </p>

            <div className="rounded-2xl overflow-hidden border border-white/10 mb-6 aspect-[16/9]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-rose-300 mb-1.5">
                  {profileData.projects.modalLabels.problem[lang]}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedProject.problem[lang]}
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-300 mb-1.5">
                  {profileData.projects.modalLabels.solution[lang]}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedProject.solution[lang]}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2.5">
                  {profileData.projects.modalLabels.impact[lang]}
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-indigo-500/10 border border-indigo-400/20 p-3 text-center"
                    >
                      <div className="font-display text-xl font-bold text-white">
                        {m.value}
                      </div>
                      <div className="text-xs text-slate-300 mt-0.5">{m.label[lang]}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] font-mono text-xs text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      {profileData.projects.sourceCode[lang]}
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-xs font-semibold text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {profileData.projects.liveDemo[lang]}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
