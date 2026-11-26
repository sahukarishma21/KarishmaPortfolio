import React, { useState } from 'react'
import {
  Code2,
  Cpu,
  Layers,
  CheckCircle,
  Search,
  Zap,
  Sparkles,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function Skills() {
  const { skills } = portfolioData
  const [searchQuery, setSearchQuery] = useState('')

  const skillGroups = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: <Code2 className="w-4 h-4 text-indigo-600" />,
      items: skills.languages,
      description: 'Languages for web, mobile, and client scripting.',
    },
    {
      id: 'frameworks',
      title: 'Frameworks & UI Libraries',
      icon: <Layers className="w-4 h-4 text-cyan-600" />,
      items: skills.frameworks,
      description: 'Component architecture, single-page apps, and cross-platform mobile.',
    },
    {
      id: 'apiIntegration',
      title: 'API & Integration',
      icon: <Cpu className="w-4 h-4 text-purple-600" />,
      items: skills.apiIntegration,
      description: 'Data synchronization, WebSockets, and REST APIs.',
    },
    {
      id: 'toolsPlatforms',
      title: 'Tools, Cloud & Platforms',
      icon: <Zap className="w-4 h-4 text-blue-600" />,
      items: skills.toolsPlatforms,
      description: 'CI/CD pipelines, version control, and design tooling.',
    },
    {
      id: 'performanceAccessibility',
      title: 'Performance & Accessibility',
      icon: <Sparkles className="w-4 h-4 text-yellow-600" />,
      items: skills.performanceAccessibility,
      description: 'Web Vitals optimization, lazy loading, and WCAG standards.',
    },
    {
      id: 'practices',
      title: 'Practices & Leadership',
      icon: <CheckCircle className="w-4 h-4 text-teal-600" />,
      items: skills.practices,
      description: 'Agile sprints, code reviews, and system design.',
    },
  ]

  const filteredGroups = skillGroups
    .map((group) => {
      let filteredItems = group.items

      if (searchQuery.trim()) {
        filteredItems = filteredItems.filter((item) =>
          item.toLowerCase().includes(searchQuery.toLowerCase().trim())
        )
      }

      return {
        ...group,
        items: filteredItems,
      }
    })
    .filter((group) => group.items.length > 0)

  return (
    <section id="skills" className="py-14 md:py-20 relative border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header (Clean without badge) */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Skills & Technologies
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Languages, frameworks, and tooling practiced across production environments.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search skill (e.g. React, TypeScript, Tailwind)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/90 backdrop-blur-sm border border-slate-300 text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-600 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-800 px-1.5 py-0.5 rounded bg-slate-100"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="p-5 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-xs hover:border-indigo-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="p-1.5 rounded-md bg-slate-100">
                    {group.icon}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {group.title}
                  </h3>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">
                  {group.description}
                </p>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-slate-100/90 text-slate-700 text-xs font-medium border border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-8 text-slate-500 text-xs">
            <p>No skills found matching "{searchQuery}". Try another keyword.</p>
          </div>
        )}

      </div>
    </section>
  )
}
