import React from 'react'
import {
  Code,
  Zap,
  Smartphone,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Award,
  GraduationCap,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function About() {
  const { personal } = portfolioData

  const pillars = [
    {
      icon: <Layers className="w-5 h-5 text-indigo-600" />,
      bg: "bg-indigo-50",
      title: 'End-to-End UI Ownership',
      description:
        'Experienced in owning features from design handoff (Figma mockups) to architecture, state management, testing, and live CI/CD production deployment.',
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-600" />,
      bg: "bg-amber-50",
      title: 'Performance & Web Vitals',
      description:
        'Optimization expertise using memoisation (useMemo, useCallback), dynamic imports, code splitting, and lazy loading for fast data-heavy dashboards.',
    },
    {
      icon: <Smartphone className="w-5 h-5 text-sky-600" />,
      bg: "bg-sky-50",
      title: 'Cross-Platform Mastery',
      description:
        'Building seamless, unified user interfaces across the web with React.js & Next.js, and natively on iOS and Android using React Native.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      bg: "bg-emerald-50",
      title: 'Enterprise & GovTech Delivery',
      description:
        'Trusted to engineer mission-critical public portals for the Government of Odisha and the National Health Mission, maintaining high accessibility and reliability.',
    },
  ]

  return (
    <section id="about" className="py-14 md:py-20 relative border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Clean Code, Scalable Architecture & User Focus
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Bridging the gap between component design systems and robust, data-intensive engineering.
          </p>
        </div>

        {/* Story & Background Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">

          {/* Main Story Card */}
          <div className="lg:col-span-7 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 p-6 sm:p-7 flex flex-col justify-between text-left shadow-xs">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-600" />
                Engineering Background & Philosophy
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                Over the past <strong>3+ years</strong>, I have worked across startups and established software teams to deliver production-grade applications. From leading frontend delivery on <strong>official Odisha Government web portals</strong> to engineering high-frequency <strong>FinTech analytics dashboards</strong>, my focus remains rooted in performance, accessibility, and component reusability.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                With a Master of Computer Applications (MCA) graduated with <strong>82% distinction</strong>, and an <strong>NPTEL Top Performer ranking in Cloud Computing</strong> from the IIT consortium, I combine analytical rigor with modern frontend trends. Whether working with React.js, Next.js, React Native, or the Groovy ecosystem, I prioritize clean architecture and code maintainability.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block">Focus Areas</span>
                <span className="text-xs font-semibold text-slate-800">React, Next.js, React Native</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block">Methodology</span>
                <span className="text-xs font-semibold text-slate-800">Agile / Scrum Sprints</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block">Location</span>
                <span className="text-xs font-semibold text-slate-800">Bhubaneswar / Remote</span>
              </div>
            </div>
          </div>

          {/* Quick Highlight Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="rounded-xl bg-indigo-50/80 backdrop-blur-sm border border-indigo-100/90 p-4 sm:p-5 text-left shadow-xs">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">NPTEL Top Performer</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Achieved top ranking nationwide in Cloud Computing certification by IIT consortium, covering distributed systems and cloud infrastructure.
              </p>
            </div>

            <div className="rounded-xl bg-sky-50/80 backdrop-blur-sm border border-sky-100/90 p-4 sm:p-5 text-left shadow-xs">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-1.5 rounded-lg bg-sky-100 text-sky-700">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">MCA Distinction (82%)</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Graduated with First Class distinction from Gangadhar Meher University, specializing in Algorithms, Data Structures, and Web Technologies.
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50/80 backdrop-blur-sm border border-emerald-100/90 p-4 sm:p-5 text-left shadow-xs">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">End-to-End Execution</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Direct experience owning code reviews, QA coordination, and production deployment across web and mobile.
              </p>
            </div>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-xs hover:border-indigo-300 hover:bg-white transition-all"
            >
              <div className={`p-2 rounded-lg ${pillar.bg} inline-block mb-3`}>
                {pillar.icon}
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1.5">{pillar.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
