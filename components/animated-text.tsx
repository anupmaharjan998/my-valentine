'use client'

import { useEffect, useState } from 'react'

interface AnimatedTextProps {
  text: string
  delay?: number
  className?: string
  type?: 'typewriter' | 'fade' | 'slide'
}

export default function AnimatedText({
  text,
  delay = 0,
  className = '',
  type = 'typewriter',
}: AnimatedTextProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (type === 'typewriter') {
        let index = 0
        const typeInterval = setInterval(() => {
          if (index < text.length) {
            setDisplayedText(text.slice(0, index + 1))
            index++
          } else {
            clearInterval(typeInterval)
          }
        }, 50)
        return () => clearInterval(typeInterval)
      } else {
        setDisplayedText(text)
        setIsVisible(true)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, delay, type])

  if (type === 'typewriter') {
    return (
      <span className={className}>
        {displayedText}
        {displayedText.length < text.length && (
          <span className="animate-pulse">|</span>
        )}
      </span>
    )
  }

  if (type === 'fade') {
    return (
      <span
        className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      >
        {displayedText}
      </span>
    )
  }

  return (
    <span
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {displayedText}
    </span>
  )
}
