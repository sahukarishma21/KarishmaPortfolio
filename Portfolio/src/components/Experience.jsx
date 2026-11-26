import React, { useState } from 'react'
import {
  Calendar,
  MapPin,
  CheckCircle,
  ChevronRight,
  Building2,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function Experience() {
  const { experience } = portfolioData
  const [selectedExp, setSelectedExp] = useState(0)

  return (
    <section id="experience" className="py-14 md:py-20 relative border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Professional Experience
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            3+ years of building web & mobile applications across enterprise and fast-paced teams.
          </p>
        </div>

        {/* Desktop & Mobile Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Company Selector Tab List */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
            {experience.map((exp, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedExp(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all flex items-center justify-between whitespace-nowrap lg:whitespace-normal min-w-[240px] lg:min-w-0 ${selectedExp === idx
                    ? 'bg-indigo-50/90 backdrop-blur-sm border-indigo-300 text-indigo-950 shadow-xs'
                    : 'bg-white/75 backdrop-blur-sm border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${selectedExp === idx
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                      }`}
                  >
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm leading-snug">
                      {exp.company}
                    </h4>
                    <p className="text-[11px] text-slate-500">{exp.period}</p>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 transition-transform hidden lg:block ${selectedExp === idx ? 'text-indigo-600 translate-x-0.5' : 'text-slate-300'
                    }`}
                />
              </button>
            ))}
          </div>

          {/* Active Experience Details Card */}
          <div className="lg:col-span-8 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/80 p-6 sm:p-7 text-left shadow-xs">

            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-slate-100 mb-5">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    {experience[selectedExp].role}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100">
                    {experience[selectedExp].badge}
                  </span>
                </div>
                <p className="text-sm font-semibold text-indigo-600 mt-0.5">
                  {experience[selectedExp].company}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{experience[selectedExp].period}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{experience[selectedExp].location}</span>
                </div>
              </div>
            </div>

            {/* Bullet achievements */}
            <div className="space-y-2.5 mb-6">
              {experience[selectedExp].highlights.map((point, pIdx) => (
                <div key={pIdx} className="flex items-start gap-2.5">
                  <div className="mt-0.5 p-0.5 rounded bg-emerald-50 text-emerald-600 shrink-0">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* Technologies used */}
            <div>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Key Technologies & Skills
              </span>
              <div className="flex flex-wrap gap-1.5">
                {experience[selectedExp].skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-md bg-slate-100/90 text-slate-700 text-xs font-medium border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* All Roles Quick Cards */}
        <div className="mt-8 pt-8 border-t border-slate-200/80">
          <h4 className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Complete Career Chronology
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedExp(idx)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedExp === idx
                    ? 'bg-indigo-50/70 border-indigo-300 shadow-xs backdrop-blur-sm'
                    : 'bg-white/75 backdrop-blur-xs border-slate-200/80 hover:border-slate-300 hover:bg-white'
                  }`}
              >
                <span className="text-[11px] font-semibold text-indigo-600 block mb-1">
                  {exp.period}
                </span>
                <h5 className="font-bold text-slate-900 text-sm mb-0.5">{exp.company}</h5>
                <p className="text-xs text-slate-600 mb-2">{exp.role}</p>
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600">
                  {exp.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
