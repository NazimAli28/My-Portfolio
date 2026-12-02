import clsx from 'clsx'
import type { Image } from '@/types/content'
import { asset } from '@/lib/asset'

/**
 * Screenshot that turns into a scroll-through of the product on hover/focus of the
 * nearest `.group`: a tall strip of real screens (public/projects/<slug>/strip.webp) slides up.
 */
export function ScrollPreview({
  slug,
  cover,
  className,
  imgRef,
  eager,
  strip,
  badge = true,
}: {
  slug: string
  cover: Image
  className?: string
  imgRef?: React.Ref<HTMLImageElement>
  eager?: boolean
  /** Override the strip (e.g. a full-page WordPress capture) */
  strip?: string
  /** Show the "Hover to preview" hint */
  badge?: boolean
}) {
  return (
    <div className={clsx('bg-raised [container-type:size] relative overflow-hidden', className)}>
      <img
        ref={imgRef}
        src={cover.thumb}
        srcSet={`${cover.thumb} 640w, ${cover.src} ${cover.w}w`}
        sizes="(min-width: 1024px) 720px, 100vw"
        alt={cover.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 size-full object-cover object-top transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0"
      />
      <img
        src={strip ?? asset(`/projects/${slug}/strip.webp`)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-x-0 top-0 w-full opacity-0 transition-[opacity,transform] duration-[7s] ease-in-out group-hover:[transform:translateY(calc(-100%+100cqh))] group-hover:opacity-100 group-focus-visible:[transform:translateY(calc(-100%+100cqh))] group-focus-visible:opacity-100 motion-reduce:duration-0"
        style={{ transitionProperty: 'transform, opacity', transitionDuration: '7s, 0.5s' }}
      />
      {badge && (
        <span className="bg-bg/80 text-muted pointer-events-none absolute top-3 right-3 rounded-full px-2.5 py-1 text-xs opacity-100 backdrop-blur transition-opacity group-hover:opacity-0 [@media(hover:none)]:hidden">
          Hover to preview
        </span>
      )}
    </div>
  )
}
