import React, { useState } from 'react'
import {
  ExternalLink,
  CheckCircle2,
  X,
  Globe,
  Shield,
  ArrowUpRight,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function Projects() {
  const { projects } = portfolioData
  const [activeModalProject, setActiveModalProject] = useState(null)

  return (
    <section id="projects" className="py-14 md:py-20 relative border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header (Clean without badge) */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Featured Projects & Platforms
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Enterprise platforms, government systems, and accessible web apps.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between overflow-hidden group hover:-translate-y-0.5"
            >
              {/* Card Header & Content */}
              <div>
                <div className={`h-2 bg-gradient-to-r ${project.color}`} />
                <div className="p-5">
                  
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                      {project.category}
                    </span>
                    {project.isGovt && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        <Shield className="w-3 h-3 text-emerald-600" />
                        Govt Initiative
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-0.5">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mb-3">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 mb-4">
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

              {/* Card Footer: Tech Tags & Links */}
              <div className="p-5 pt-0 mt-auto">
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100/90 text-slate-700 border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-semibold text-slate-600 hover:text-indigo-600 flex items-center gap-1 transition-colors"
                  >
                    <span>Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Live Site</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-slate-400 italic">
                      Internal Enterprise
                    </span>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Architecture & Details Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="relative w-full max-w-xl rounded-xl bg-white border border-slate-200 p-6 text-left shadow-2xl max-h-[85vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${activeModalProject.color} mb-3`} />
            
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {activeModalProject.category}
              </span>
              {activeModalProject.isGovt && (
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                  Govt System
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-0.5">
              {activeModalProject.title}
            </h3>
            <p className="text-xs text-slate-500 font-medium mb-3">
              {activeModalProject.subtitle}
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {activeModalProject.description}
            </p>

            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Features & Implementation
            </h4>
            <div className="space-y-2 mb-5 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              {activeModalProject.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Stack & Technologies
            </h4>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {activeModalProject.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {activeModalProject.demoUrl && (
              <div className="pt-3 border-t border-slate-100 flex justify-end">
                <a
                  href={activeModalProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Open {activeModalProject.demoDisplay}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  )
}
