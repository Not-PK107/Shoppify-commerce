import { useState } from 'react'

export function ProductGallery({ images = [], title = 'Product' }) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-[3/4] bg-stone-100 rounded-sm flex items-center justify-center text-stone-400 text-sm uppercase tracking-wider">
        No product imagery
      </div>
    )
  }

  const activeImage = images[selectedIndex] || images[0]

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[620px] scrollbar-none py-1">
          {images.map((img, idx) => (
            <button
              key={img.url || idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative shrink-0 w-16 h-20 md:w-20 md:h-24 bg-stone-100 rounded-sm overflow-hidden border-2 transition-all ${
                selectedIndex === idx
                  ? 'border-stone-900 opacity-100 ring-1 ring-stone-900'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt={img.altText || `${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Image Frame */}
      <div className="flex-1 relative aspect-[3/4] bg-stone-100 rounded-sm overflow-hidden border border-stone-200/60">
        <img
          src={activeImage.url}
          alt={activeImage.altText || title}
          className="w-full h-full object-cover object-center transition-all duration-300"
          loading="eager"
        />
      </div>
    </div>
  )
}
