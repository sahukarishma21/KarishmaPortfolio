import React, { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { portfolioData } from '../data/portfolioData'

export default function Contact() {
  const { personal } = portfolioData
  const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || ''

  const [copiedEmail, setCopiedEmail] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' })

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`)
    const body = encodeURIComponent(
      `Hello Karishma,\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    )
    window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`, '_blank')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatusMessage({ type: '', text: '' })

    // If Formspree ID is configured, send via Formspree API directly to Gmail
    if (FORMSPREE_ID && FORMSPREE_ID.trim().length > 0 && FORMSPREE_ID !== 'YOUR_FORMSPREE_FORM_ID') {
      try {
        const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID.trim()}`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            _replyto: formData.email,
          }),
        })

        if (response.ok) {
          setSubmitted(true)
          setStatusMessage({ type: 'success', text: 'Message delivered directly to your inbox!' })
        } else {
          const data = await response.json().catch(() => ({}))
          setStatusMessage({
            type: 'error',
            text: data.error || 'Direct delivery encountered an issue. Opening email app...',
          })
          openMailtoFallback()
          setSubmitted(true)
        }
      } catch (err) {
        setStatusMessage({
          type: 'error',
          text: 'Network issue. Opening your email app to send...',
        })
        openMailtoFallback()
        setSubmitted(true)
      } finally {
        setIsSubmitting(false)
      }
    } else {
      // Automatic fallback if Formspree ID is not yet filled in .env:
      // Instantly opens default email client / Gmail with full details pre-filled
      openMailtoFallback()
      setSubmitted(true)
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-14 md:py-20 relative border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Let's Connect & Collaborate
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            I’m currently open to roles as a Senior Frontend Engineer, Full-Stack Developer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left">

          {/* Contact Details Cards (Col-span 5) */}
          <div className="lg:col-span-5 space-y-3">

            {/* Direct Email Card */}
            <div className="p-5 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  Email Address
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${personal.email}`}
                className="text-sm sm:text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors block mb-0.5"
              >
                {personal.email}
              </a>
              <p className="text-xs text-slate-500">Quick response within 24 hours.</p>
            </div>

            {/* Direct Phone Card */}
            <div className="p-5 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 block mb-1.5">
                Phone / WhatsApp
              </span>
              <a
                href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                className="text-sm sm:text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors block mb-0.5"
              >
                {personal.phoneDisplay}
              </a>
              <p className="text-xs text-slate-500">Available Mon – Sat, 9 AM – 7 PM IST.</p>
            </div>

            {/* Social & Profiles Card */}
            <div className="p-5 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 block mb-2.5">
                Professional Profiles
              </span>
              <div className="space-y-2">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/80 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-medium transition-colors border border-slate-200"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="w-4 h-4 text-blue-600" />
                    <span>linkedin.com/in/{personal.linkedinHandle}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/80 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-medium transition-colors border border-slate-200"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-slate-900" />
                    <span>github.com/{personal.githubHandle}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Location Pill */}
            <div className="p-3.5 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 flex items-center gap-2.5 text-slate-600 text-xs shadow-xs">
              <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Based in <strong>Bhubaneswar, India</strong> — Open to Remote & Relocation worldwide.</span>
            </div>

          </div>

          {/* Interactive Inquiry Form (Col-span 7) */}
          <div className="lg:col-span-7 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 p-5 sm:p-7 shadow-xs">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              Send a Direct Message
            </h3>

            {submitted ? (
              <div className="p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-center animate-in fade-in">
                <Check className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <h4 className="text-base font-bold text-slate-900 mb-1">Message Sent Successfully!</h4>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Thank you for reaching out, <strong>{formData.name || 'there'}</strong>. Your inquiry has been routed to <strong>{personal.email}</strong>. Karishma will reply shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', email: '', subject: '', message: '' })
                    setStatusMessage({ type: '', text: '' })
                    setStatusMessage({ type: '', text: '' })
                  }}
                  className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {statusMessage.text && statusMessage.type === 'error' && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                      <span>{statusMessage.text}</span>
                    </div>
                    <a
                      href={`mailto:${personal.email}?subject=${encodeURIComponent(formData.subject)}`}
                      className="underline font-semibold hover:text-rose-900"
                    >
                      Open Gmail
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Subject / Role</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Frontend Opportunity / Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Hi Karishma, we would like to discuss..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-600 focus:bg-white resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending to Gmail...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  )
}
