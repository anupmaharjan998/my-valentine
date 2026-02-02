'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  type: 'heart' | 'star' | 'sparkle'
  opacity: number
  rotation: number
  rotationSpeed: number
}

interface ParticleEffectsProps {
  isActive: boolean
}

export default function ParticleEffects({ isActive }: ParticleEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Particle[] = []

    const createParticle = () => {
      const types: Array<'heart' | 'star' | 'sparkle'> = ['heart', 'star', 'sparkle']
      const type = types[Math.floor(Math.random() * types.length)]

      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * -3 - 1,
        size: Math.random() * 20 + 5,
        type,
        opacity: Math.random() * 0.7 + 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
      }
    }

    const drawHeart = (x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.scale(size / 20, size / 20)
      ctx.beginPath()
      ctx.moveTo(0, 6.235)
      ctx.bezierCurveTo(-9.03, -3.05, -18.06, 3.06, -18.06, 10.065)
      ctx.bezierCurveTo(-18.06, 20.13, 0, 28.185, 0, 28.185)
      ctx.bezierCurveTo(0, 28.185, 18.06, 20.13, 18.06, 10.065)
      ctx.bezierCurveTo(18.06, 3.06, 9.03, -3.05, 0, 6.235)
      ctx.restore()
    }

    const drawStar = (x: number, y: number, size: number) => {
      ctx.save()
      ctx.translate(x, y)
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2
        const innerAngle = ((i + 0.5) * 4 * Math.PI) / 5 - Math.PI / 2
        ctx.moveTo(Math.cos(angle) * size, Math.sin(angle) * size)
        ctx.lineTo(Math.cos(innerAngle) * (size * 0.4), Math.sin(innerAngle) * (size * 0.4))
        ctx.stroke()
      }
      ctx.restore()
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      if (isActive && Math.random() < 0.1) {
        particles.push(createParticle())
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]

        p.x += p.vx
        p.y += p.vy
        p.vy += 0.1 // gravity
        p.opacity -= 0.01
        p.rotation += p.rotationSpeed

        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.fillStyle = '#ec4899'
        ctx.strokeStyle = '#ec4899'
        ctx.lineWidth = 1

        if (p.type === 'heart') {
          drawHeart(p.x, p.y, p.size, p.rotation)
          ctx.fill()
        } else if (p.type === 'star') {
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          drawStar(0, 0, p.size / 10)
          ctx.restore()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()

        if (p.opacity <= 0 || p.y > canvas.height) {
          particles.splice(i, 1)
        }
      }

      requestAnimationFrame(animate)
    }

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    animate()

    return () => window.removeEventListener('resize', handleResize)
  }, [isActive])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      style={{ background: 'transparent' }}
    />
  )
}
