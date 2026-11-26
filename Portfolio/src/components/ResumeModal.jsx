import React from 'react'
import {
  X,
  Printer,
  Mail,
  Phone,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { portfolioData } from '../data/portfolioData'

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const { personal, skills, experience, projects, education, certifications } = portfolioData

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto print:p-0 print:bg-white print:static">

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-white text-slate-800 rounded-xl shadow-2xl my-6 overflow-hidden print:shadow-none print:m-0 print:rounded-none print:w-full print:max-w-none border border-slate-200">

        {/* Action Bar (Hidden on print) */}
        <div className="flex items-center justify-between px-5 py-3 bg-slate-100 text-slate-800 border-b border-slate-200 print:hidden">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs sm:text-sm">Resume Preview</span>
            <span className="text-xs text-slate-500">• Karishma Sahu</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-6 sm:p-10 text-left font-sans text-slate-800 leading-normal max-h-[82vh] overflow-y-auto print:max-h-none print:p-8 print:overflow-visible">

          {/* Header */}
          <div className="text-center pb-5 border-b border-slate-300 mb-5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 uppercase mb-1.5">
              {personal.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-500" />
                {personal.email}
              </span>
              <span>|</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-500" />
                {personal.phone}
              </span>
              <span>|</span>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline flex items-center gap-1"
              >
                <LinkedinIcon className="w-3 h-3 text-blue-600 inline" />
                linkedin.com/in/{personal.linkedinHandle}
              </a>
              <span>|</span>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-800 hover:underline flex items-center gap-1"
              >
                <GithubIcon className="w-3 h-3 text-slate-800 inline" />
                github.com/{personal.githubHandle}
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-1.5">
              Professional Summary
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed text-justify">
              {personal.summary}
            </p>
          </div>

          {/* Work Experience */}
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-3">
              Work Experience
            </h2>

            <div className="space-y-4">
              {experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs mb-0.5">
                    <div>
                      <strong className="text-slate-900 font-bold">
                        {exp.company}
                      </strong>{' '}
                      — <span className="font-semibold text-slate-700">{exp.role}</span> ({exp.type})
                    </div>
                    <div className="font-semibold text-slate-700 whitespace-nowrap">
                      {exp.period}
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-500 italic mb-1.5">
                    {exp.location}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-slate-700">
                    {exp.highlights.map((point, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
              Technical Skills
            </h2>
            <div className="space-y-1 text-xs text-slate-700">
              <p>
                <strong className="text-slate-900">Languages:</strong>{' '}
                {skills.languages.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">Groovy Ecosystem:</strong>{' '}
                {skills.groovyEcosystem.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">Frameworks & Libraries:</strong>{' '}
                {skills.frameworks.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">API & Integration:</strong>{' '}
                {skills.apiIntegration.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">Testing & Quality:</strong>{' '}
                {skills.testingQuality.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">Build & Dev Tools:</strong>{' '}
                {skills.buildTools.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">Tools & Platforms:</strong>{' '}
                {skills.toolsPlatforms.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">Performance & Accessibility:</strong>{' '}
                {skills.performanceAccessibility.join(', ')}
              </p>
              <p>
                <strong className="text-slate-900">Practices & Other Skills:</strong>{' '}
                {skills.practices.join(', ')}
              </p>
            </div>
          </div>

          {/* Key Projects */}
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
              Projects
            </h2>
            <div className="space-y-3">
              {projects.slice(0, 4).map((proj, idx) => (
                <div key={idx}>
                  <div className="flex flex-wrap items-center gap-1 text-xs font-semibold text-slate-900 mb-0.5">
                    <span className="font-bold">{proj.title}</span>
                    <span>|</span>
                    <span className="text-slate-600 font-normal italic">
                      {proj.tags.join(', ')}
                    </span>
                    {proj.demoDisplay && (
                      <>
                        <span>|</span>
                        <span className="text-blue-600 font-normal">
                          {proj.demoDisplay}
                        </span>
                      </>
                    )}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-slate-700">
                    {proj.features.map((feat, fIdx) => (
                      <li key={fIdx} className="leading-relaxed">
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-1.5 text-xs text-slate-700">
              {education.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <strong className="text-slate-900">{edu.degree}</strong>
                    <div className="text-slate-600 text-[11px]">
                      {edu.institution}, {edu.location} | {edu.score}
                    </div>
                  </div>
                  <div className="font-semibold text-slate-700 whitespace-nowrap">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements & Certifications */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-1.5">
              Achievements & Certifications
            </h2>
            <div className="space-y-1 text-xs text-slate-700">
              {certifications.map((cert, idx) => (
                <p key={idx} className="leading-relaxed">
                  ● <strong className="text-slate-900">{cert.title}</strong>: {cert.description}
                </p>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
