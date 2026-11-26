import React, { useEffect } from 'react'
import { X, ZoomIn } from 'lucide-react'

export default function ImageModal({ isOpen, onClose, imageSrc, caption }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-full max-h-[92vh] flex flex-col items-center animate-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-10 p-2 rounded-full bg-slate-900/90 text-white hover:bg-slate-800 border border-slate-700 shadow-lg transition-transform hover:scale-105"
          title="Close (Esc)"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Full Image */}
        <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-slate-950/40">
          <img
            src={imageSrc}
            alt={caption || 'Karishma Sahu'}
            className="max-h-[82vh] w-auto max-w-[92vw] sm:max-w-[85vw] object-contain block"
          />
        </div>

        {/* Caption */}
        {caption && (
          <div className="mt-3 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-white text-xs font-medium shadow-md">
            {caption}
          </div>
        )}
      </div>
    </div>
  )
}
