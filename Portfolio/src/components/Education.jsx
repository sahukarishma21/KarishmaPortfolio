import React from 'react'
import {
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  CheckCircle2,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function Education() {
  const { education, certifications } = portfolioData

  return (
    <section id="education" className="py-14 md:py-20 relative border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Education & Certifications
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Formal computing education and recognized national cloud certifications.
          </p>
        </div>

        {/* Education & Certification Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Education Degrees (Col-span 7) */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-3">
              <GraduationCap className="w-4 h-4 text-indigo-600" />
              Degrees & Qualifications
            </h3>

            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100">
                      {edu.badge}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                      {edu.score}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-0.5">{edu.degree}</h4>
                <div className="flex items-center gap-2 text-indigo-700 font-medium text-xs sm:text-sm mb-2.5">
                  <span>{edu.institution}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500 flex items-center gap-1 text-xs">
                    <MapPin className="w-3 h-3" />
                    {edu.location}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications & Distinctions (Col-span 5) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-amber-600" />
              National Honors & Certifications
            </h3>

            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-xl bg-amber-50/70 backdrop-blur-md border border-amber-200/70 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold border border-amber-200 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    {cert.badge}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {cert.date}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900 mb-1">
                  {cert.title}
                </h4>
                <p className="text-xs font-semibold text-indigo-700 mb-2.5">
                  {cert.issuer}
                </p>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-amber-200/50 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Distributed Systems & Cloud Models</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Virtualization & Multi-tenant Architecture</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
