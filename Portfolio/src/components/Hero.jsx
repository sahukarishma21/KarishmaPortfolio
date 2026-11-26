import React, { useState } from 'react'
import {
  ArrowRight,
  Download,
  Mail,
  Phone,
  Terminal,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { portfolioData } from '../data/portfolioData'

export default function Hero({ onOpenResume }) {
  const { personal } = portfolioData
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  return (
    <section id="home" className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50/90 backdrop-blur-xs border border-emerald-200 text-xs text-emerald-800 font-medium mb-4 shadow-xs">
              <span className="relative flex h-2 w-2">


              </span>

            </div>

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-2">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600">Karishma Sahu</span>
            </h1>

            {/* Subheading Role */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-base sm:text-lg font-semibold text-slate-700">
                Senior Frontend Developer
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs sm:text-sm text-slate-500 font-medium">
                3+ Years Experience
              </span>
            </div>

            {/* Summary */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-xl">
              Specializing in building scalable, accessible, and high-performance web & mobile applications using{' '}
              <span className="text-slate-900 font-medium">React.js</span>,{' '}
              <span className="text-slate-900 font-medium">Next.js</span>,{' '}
              <span className="text-slate-900 font-medium">React Native</span>, and{' '}
              <span className="text-slate-900 font-medium">TypeScript</span>. Proven experience leading frontend delivery for{' '}
              <span className="text-indigo-700 font-medium">Odisha Government enterprise portals</span> and live{' '}
              <span className="text-indigo-700 font-medium">FinTech trading dashboards</span>.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-6 w-full sm:w-auto">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs sm:text-sm shadow-xs transition-colors w-full sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/80 hover:bg-white text-slate-700 font-medium text-xs sm:text-sm border border-slate-200/90 shadow-xs backdrop-blur-xs transition-colors w-full sm:w-auto"
              >
                <Download className="w-3.5 h-3.5 text-indigo-600" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 font-medium text-xs sm:text-sm hover:bg-slate-100/70 transition-colors w-full sm:w-auto"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Contact Pills / Socials */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200/70 w-full">
              {/* Email */}
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white text-xs text-slate-700 border border-slate-200/90 transition-colors shadow-xs backdrop-blur-xs"
                title="Click to copy email address"
              >
                <Mail className="w-3.5 h-3.5 text-indigo-600" />
                <span>{personal.email}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-400" />
                )}
              </button>

              {/* Phone */}
              <a
                href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white text-xs text-slate-700 border border-slate-200/90 transition-colors shadow-xs backdrop-blur-xs"
              >
                <Phone className="w-3.5 h-3.5 text-indigo-600" />
                <span>{personal.phoneDisplay}</span>
              </a>

              {/* LinkedIn */}
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white text-xs text-slate-700 border border-slate-200/90 transition-colors shadow-xs backdrop-blur-xs"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-blue-600" />
                <span>LinkedIn</span>
                <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
              </a>

              {/* GitHub */}
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white text-xs text-slate-700 border border-slate-200/90 transition-colors shadow-xs backdrop-blur-xs"
              >
                <GithubIcon className="w-3.5 h-3.5 text-slate-800" />
                <span>GitHub</span>
                <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
              </a>
            </div>

          </div>

          {/* Right Column: Code Card in Glassmorphic Light IDE Style */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/90 shadow-lg shadow-indigo-500/5 overflow-hidden text-left font-mono text-xs">

              {/* Window Header */}
              <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50/80 border-b border-slate-200/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                  <span className="ml-2 text-slate-700 text-xs font-sans font-medium flex items-center gap-1.5">
                    <span className="text-sky-500 font-bold">⚛</span>
                    KarishmaSahu.jsx
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-sans">React 19</span>
              </div>

              {/* Code Content in Authentic React JSX */}
              <div className="p-4 space-y-1.5 text-slate-700 overflow-x-auto leading-relaxed">
                <div>
                  <span className="text-purple-600 font-semibold">import</span>{' '}
                  <span className="text-slate-800">React</span>, &#123;{' '}
                  <span className="text-indigo-600">useState</span> &#125;{' '}
                  <span className="text-purple-600 font-semibold">from</span>{' '}
                  <span className="text-emerald-700">'react'</span>;
                </div>

                <div className="pt-1">
                  <span className="text-purple-600 font-semibold">export default function</span>{' '}
                  <span className="text-indigo-700 font-bold">SeniorFrontendDeveloper</span>() &#123;
                </div>

                <div className="pl-4">
                  <span className="text-purple-600 font-semibold">const</span> [
                  <span className="text-slate-800 font-medium">engineer</span>] ={' '}
                  <span className="text-indigo-600 font-semibold">useState</span>(&#123;
                </div>

                <div className="pl-8 text-slate-600">
                  name: <span className="text-emerald-700">"Karishma Sahu"</span>,
                </div>

                <div className="pl-8 text-slate-600">
                  role: <span className="text-emerald-700">"Senior Frontend Developer"</span>,
                </div>

                <div className="pl-8 text-slate-600">
                  experience: <span className="text-amber-700 font-semibold">"3+ Years"</span>,
                </div>

                <div className="pl-8 text-slate-600">
                  stack: [<span className="text-sky-700 font-sans text-[11px]">"React.js", "Next.js", "TypeScript", "Tailwind CSS"</span>],
                </div>

                <div className="pl-8 text-slate-600">
                  keyImpact: [<span className="text-emerald-700 font-sans text-[11px]">"Odisha Govt Portals", "NHM Healthcare", "FinTech"</span>],
                </div>

                <div className="pl-4">&#125;);</div>

                <div className="pt-1 pl-4">
                  <span className="text-purple-600 font-semibold">return</span> (
                </div>

                <div className="pl-8">
                  <span className="text-sky-600 font-semibold">&lt;ProductionReadyUI</span>
                </div>
                <div className="pl-12 text-slate-600">
                  developer=&#123;<span className="text-slate-900 font-medium">engineer.name</span>&#125;
                </div>
                <div className="pl-12 text-slate-600">
                  performance=<span className="text-emerald-700">"Sub-second & Optimized"</span>
                </div>
                <div className="pl-12 text-slate-600">
                  status=<span className="text-emerald-700 font-semibold">"Ready for Opportunities 🚀"</span>
                </div>
                <div className="pl-8">
                  <span className="text-sky-600 font-semibold">/&gt;</span>
                </div>

                <div className="pl-4">);</div>
                <div>&#125;</div>

                {/* Status Bar */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between font-sans text-[11px]">
                  <span className="text-slate-500 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Verified & Tested
                  </span>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium">
                    Production Grade
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Metrics Banner */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {personal.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-indigo-300 hover:bg-white transition-all text-left"
            >
              <div className="text-xl sm:text-2xl font-bold text-indigo-600 mb-0.5">
                {metric.value}
              </div>
              <div className="text-xs font-medium text-slate-500">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
