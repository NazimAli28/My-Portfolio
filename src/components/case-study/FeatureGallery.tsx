import { useCallback, useState } from 'react'
import { Lightbox } from './Lightbox'
import type { Feature, Image } from '@/types/content'

export function FeatureGallery({ features, gallery }: { features: Feature[]; gallery: Image[] }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)

  const go = useCallback((i: number, d: 1 | -1) => {
    setDirection(d)
    setIndex(i)
  }, [])
  const close = useCallback(() => setOpen(false), [])

  return (
    <div className="mt-12">
      <ul className="grid gap-4 sm:grid-cols-2">
        {features.map((f) => (
          <li
            key={f.title}
            className="border-line bg-surface hover:border-text rounded-[var(--radius-frame)] border p-6 transition-[border-color,box-shadow] duration-300"
          >
            <h3 className="font-sans text-xl font-semibold tracking-normal">{f.title}</h3>
            <p className="text-muted mt-2">{f.body}</p>
          </li>
        ))}
      </ul>

      {gallery.length > 0 && (
        <>
          <h3 className="mt-16 font-sans text-2xl font-semibold tracking-normal">Screens</h3>
          <ul className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {gallery.map((img, i) => (
              <li key={img.src} className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => {
                    setDirection(1)
                    setIndex(i)
                    setOpen(true)
                  }}
                  aria-label={`Open screenshot ${i + 1} of ${gallery.length}: ${img.caption ?? img.alt}`}
                  className="group block w-full cursor-zoom-in text-left"
                >
                  <img
                    src={img.thumb}
                    alt={img.alt}
                    width={img.w}
                    height={img.h}
                    loading="lazy"
                    decoding="async"
                    style={{ aspectRatio: `${img.w} / ${img.h}` }}
                    className="rounded-input border-line bg-surface group-hover:border-text h-auto w-full border object-cover transition-[border-color,box-shadow] duration-300"
                  />
                  {img.caption && (
                    <span className="text-muted mt-2 block text-sm">{img.caption}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <Lightbox
            images={gallery}
            index={index}
            open={open}
            direction={direction}
            onGo={go}
            onClose={close}
          />
        </>
      )}
    </div>
  )
}
