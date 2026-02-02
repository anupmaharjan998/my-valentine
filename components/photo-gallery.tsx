'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface PhotoGalleryProps {
  photos: { id: string; url: string; label: string }[]
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [visiblePhotos, setVisiblePhotos] = useState<Set<string>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const photoId = entry.target.getAttribute('data-photo-id')
            if (photoId) {
              setVisiblePhotos((prev) => new Set([...prev, photoId]))
            }
          }
        })
      },
      { threshold: 0.1 }
    )

    const photoElements = containerRef.current?.querySelectorAll('[data-photo-id]')
    photoElements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="py-16 px-4 bg-gradient-to-b from-transparent to-rose-50/30 dark:to-rose-950/20"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
        Our Memories Together
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {photos.map((photo, idx) => (
          <div
            key={photo.id}
            data-photo-id={photo.id}
            className={`group relative overflow-hidden rounded-xl shadow-lg transform transition-all duration-700 ${
              visiblePhotos.has(photo.id)
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative h-64 w-full bg-gray-200 dark:bg-gray-700">
              <Image
                src={photo.url || "/placeholder.svg"}
                alt={photo.label}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            {/*<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">*/}
            {/*  <p className="text-white font-semibold text-lg">{photo.label}</p>*/}
            {/*</div>*/}
            <div className="absolute inset-0 border-2 border-rose-400/0 group-hover:border-rose-400/100 transition-all duration-300 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  )
}
