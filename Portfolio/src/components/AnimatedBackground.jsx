import React, { useEffect, useRef } from 'react'

export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Generate responsive floating particles
    const particleCount = Math.min(Math.max(Math.floor((width * height) / 22000), 25), 55)
    const particles = []
    const colors = [
      'rgba(99, 102, 241, 0.65)',  // Indigo
      'rgba(168, 85, 247, 0.6)',   // Purple
      'rgba(14, 165, 233, 0.65)',  // Cyan / Sky
      'rgba(16, 185, 129, 0.55)',  // Emerald
      'rgba(244, 63, 94, 0.5)',    // Rose
    ]

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 1.2,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    let mouseX = -1000
    let mouseY = -1000
    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Draw and update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        // Wrap around boundaries
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        // Draw particle dot with glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 4
        ctx.fill()
        ctx.shadowBlur = 0

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.3 * (1 - dist / 130)})`
            ctx.lineWidth = 1
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }

        // Connect with interactive mouse pointer
        const dx = p.x - mouseX
        const dy = p.y - mouseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 160) {
          ctx.beginPath()
          ctx.strokeStyle = `rgba(129, 140, 248, ${0.6 * (1 - dist / 160)})`
          ctx.lineWidth = 1.3
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouseX, mouseY)
          ctx.stroke()
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      
      {/* 1. Large Vibrant Aurora Light Blobs */}
      {/* Top Left: Indigo & Purple Glowing Mesh */}
      <div className="absolute -top-32 -left-32 w-[650px] h-[650px] bg-gradient-to-tr from-indigo-300/40 via-purple-300/35 to-sky-200/25 rounded-full blur-[90px] animate-pulse-glow" />

      {/* Top Right: Sky Blue & Cyan Glowing Mesh */}
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-gradient-to-bl from-sky-300/40 via-indigo-200/35 to-teal-100/30 rounded-full blur-[90px] animate-pulse-glow" />

      {/* Center Left: Mint & Emerald Mesh */}
      <div className="absolute top-[40%] -left-32 w-[520px] h-[520px] bg-gradient-to-r from-emerald-200/35 via-teal-200/30 to-transparent rounded-full blur-[100px] animate-pulse-glow" />

      {/* Bottom Right: Sunset Rose & Amber Mesh */}
      <div className="absolute bottom-0 -right-24 w-[600px] h-[600px] bg-gradient-to-tl from-rose-200/35 via-amber-200/30 to-indigo-100/35 rounded-full blur-[100px] animate-pulse-glow" />

      {/* 2. Geometric Dot Grid Pattern */}
      <div className="absolute inset-0 bg-grid-dots opacity-20" />
      <div className="absolute inset-0 bg-grid-lines opacity-15" />

      {/* 3. Interactive Floating Particle Network Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* 4. Visible Floating Tech Badges (Floating on margins) */}
      <div className="hidden lg:block">
        {/* Left Margin Floating Badges */}
        <div className="absolute top-[18%] left-[3%] animate-float-slow">
          <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-indigo-200 text-indigo-700 font-mono text-xs font-semibold shadow-md flex items-center gap-1.5">
            <span className="text-sky-500 font-bold">⚛</span>
            <span>React.js</span>
          </div>
        </div>

        <div className="absolute top-[42%] left-[2%] animate-float-reverse">
          <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-purple-200 text-purple-700 font-mono text-xs font-semibold shadow-md flex items-center gap-1.5">
            <span>&#123; TypeScript &#125;</span>
          </div>
        </div>

        <div className="absolute top-[68%] left-[3.5%] animate-float-fast">
          <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-amber-300 text-amber-700 font-mono text-xs font-semibold shadow-md flex items-center gap-1.5">
            <span className="px-1 py-0.2 rounded bg-amber-400 text-slate-900 font-bold text-[10px]">JS</span>
            <span>JavaScript</span>
          </div>
        </div>

        {/* Right Margin Floating Badges */}
        <div className="absolute top-[22%] right-[3%] animate-float-reverse">
          <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-sky-200 text-sky-700 font-mono text-xs font-semibold shadow-md flex items-center gap-1.5">
            <span>Next.js 15</span>
          </div>
        </div>

        <div className="absolute top-[48%] right-[2%] animate-float-slow">
          <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-cyan-200 text-cyan-700 font-mono text-xs font-semibold shadow-md flex items-center gap-1.5">
            <span>Tailwind CSS</span>
          </div>
        </div>

        <div className="absolute top-[72%] right-[3.5%] animate-float-fast">
          <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-sky-300 text-sky-700 font-mono text-xs font-semibold shadow-md flex items-center gap-1.5">
            <span className="text-sky-600 font-bold">📱</span>
            <span>React Native</span>
          </div>
        </div>
      </div>

    </div>
  )
}
