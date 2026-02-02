'use client'

import React from "react"

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ValentineQuiz from '@/components/valentine-quiz'
import PhotoGallery from '@/components/photo-gallery'
import MusicPlayer from '@/components/music-player'
import ParticleEffects from '@/components/particle-effects'
import AnimatedText from '@/components/animated-text'

type PageState = 'quiz' | 'proposal' | 'celebration'

export default function ValentinePage() {
  const [pageState, setPageState] = useState<PageState>('quiz')
  const [yesButtonScale, setYesButtonScale] = useState(1)

  // Sample memory photos - replace with your actual photos
    const memoryPhotos = [
        {
            id: '1',
            url: '/images/memory-1.jpeg',
            label: 'image',
        },
        {
            id: '2',
            url: '/images/memory-2.jpeg',
            label: 'image',
        },
        {
            id: '3',
            url: '/images/memory-3.jpeg',
            label: 'image',
        },
        {
            id: '4',
            url: '/images/memory-4.jpeg',
            label: 'image',
        },
        {
            id: '5',
            url: '/images/memory-5.jpeg',
            label: 'image',
        },
        {
            id: '6',
            url: '/images/memory-6.jpeg',
            label: 'image',
        },
    ]


    const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget
    const randomX = (Math.random() - 0.5) * 200
    const randomY = (Math.random() - 0.5) * 200
    button.style.transform = `translate(${randomX}px, ${randomY}px)`
  }

  const handleYesHover = () => {
    setYesButtonScale(1.05)
  }

  const handleYesLeave = () => {
    setYesButtonScale(1)
  }

  if (pageState === 'quiz') {
    return <ValentineQuiz onComplete={() => setPageState('proposal')} />
  }

  if (pageState === 'celebration') {
    return (
      <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-rose-900 via-red-800 to-pink-700 dark:from-rose-950 dark:via-red-900 dark:to-pink-950 flex items-center justify-center">
        <ParticleEffects isActive={true} />

        <div className="relative z-10 text-center max-w-2xl px-4">
          <div className="mb-6 flex justify-center gap-4">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className="w-12 h-12 text-white animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
                fill="currentColor"
              />
            ))}
          </div>

          <AnimatedText
            text="You've made me the happiest person alive! 💕"
            type="typewriter"
            className="text-4xl md:text-5xl font-bold text-white mb-6 block"
          />

          <p className="text-xl md:text-2xl text-pink-100 mb-12">
            I can't wait to celebrate this Valentine's Day with you.
          </p>

          <div className="space-y-4">
            <Button
              onClick={() => setPageState('proposal')}
              className="bg-white text-rose-600 hover:bg-rose-50 px-8 py-3 rounded-full font-semibold text-lg"
            >
              Back to Proposal
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-rose-950 dark:via-slate-900 dark:to-red-950">
      {/*<ParticleEffects isActive={pageState == 'celebration'} />*/}
        <ParticleEffects isActive={pageState !== 'proposal' && pageState !== 'quiz'} />

        <MusicPlayer />

      {/* Header with animated text */}
      <header className="relative z-20 pt-12 pb-8 text-center">
        <div className="mb-4 flex justify-center gap-2 animate-pulse">
          <Heart className="w-6 h-6 text-rose-500" fill="currentColor" />
          <Heart className="w-6 h-6 text-rose-500" fill="currentColor" />
          <Heart className="w-6 h-6 text-rose-500" fill="currentColor" />
        </div>
        <AnimatedText
          text="You know what day is coming?"
          type="typewriter"
          delay={200}
          className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white block"
        />
      </header>

      {/* Photo Gallery */}
      <PhotoGallery photos={memoryPhotos} />

      {/* Main Proposal Section */}
      <section className="relative z-20 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="mb-8 flex justify-center">
              <Heart className="w-16 h-16 text-rose-500 animate-bounce" fill="currentColor" />
            </div>

            <AnimatedText
              text="Will you be my Valentine?"
              delay={800}
              type="fade"
              className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white block"
            />

            <AnimatedText
              text="I want to spend every moment with you, not just Valentine's Day."
              delay={1200}
              type="fade"
              className="text-lg text-center text-gray-600 dark:text-gray-300 mb-12 block"
            />

            {/* Interactive Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button
                onMouseEnter={handleYesHover}
                onMouseLeave={handleYesLeave}
                onClick={() => setPageState('celebration')}
                style={{ transform: `scale(${yesButtonScale})` }}
                className="bg-gradient-to-r from-rose-400 to-red-500 hover:from-rose-500 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2 relative z-50"
              >
                Yes! 💕 <Heart className="w-5 h-5" fill="currentColor" />
              </button>

              <button
                onMouseEnter={handleNoHover}
                className="bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-200 shadow-lg relative z-40"
              >
                No
              </button>
            </div>

            {/* Decorative elements */}
            <div className="mt-12 flex justify-center gap-2">
              {[...Array(7)].map((_, i) => (
                <Heart
                  key={i}
                  className="w-3 h-3 text-rose-300 dark:text-rose-600"
                  fill="currentColor"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 py-12 text-center text-gray-600 dark:text-gray-400 text-sm">
        <p>Made with love for the person who makes my heart skip a beat. 💗</p>
      </footer>
    </div>
  )
}
