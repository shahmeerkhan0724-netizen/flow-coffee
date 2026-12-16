import { useState } from 'react'
import { LuCoffee } from 'react-icons/lu'
import { cn } from '../utils/format'

/**
 * Image with a quiet loading shimmer and an on-brand fallback if the file
 * cannot be loaded.
 */
export default function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  loading = 'lazy',
  sizes,
  fetchPriority,
  width,
  height,
}) {
  const [status, setStatus] = useState('loading')

  return (
    <div className={cn('relative overflow-hidden bg-beige/50', className)}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        width={width}
        height={height}
        sizes={sizes}
        fetchPriority={fetchPriority}
        ref={(node) => {
          if (node?.complete && node.naturalWidth > 0) setStatus('loaded')
        }}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-700 ease-out',
          status === 'loaded' ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
      {status === 'loading' ? (
        <span
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-beige/80 via-cream to-beige/60"
          aria-hidden="true"
        />
      ) : null}
      {status === 'error' ? (
        <span
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-beige/80 text-espresso/40"
          aria-hidden="true"
        >
          <LuCoffee className="h-6 w-6" />
          <span className="text-[0.6rem] uppercase tracking-[0.3em]">Flow</span>
        </span>
      ) : null}
    </div>
  )
}
