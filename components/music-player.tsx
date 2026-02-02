'use client'

import { useEffect, useRef } from 'react'

let audioEl: HTMLAudioElement | null = null

export function startMusicFromBeginning() {
    if (!audioEl) return

    audioEl.pause()
    audioEl.currentTime = 0
    audioEl.muted = false
    audioEl.play().catch(err => {
        console.error('Music play failed:', err)
    })
}

export default function MusicPlayer() {
    const audioRef = useRef<HTMLAudioElement>(null)

    useEffect(() => {
        if (!audioRef.current) return

        audioEl = audioRef.current
        audioEl.loop = true
        audioEl.volume = 0.4
        audioEl.muted = true

        return () => {
            audioEl = null
        }
    }, [])

    return (
        <audio
            ref={audioRef}
            src="/music.mp3"
            preload="auto"
            playsInline
        />
    )
}
