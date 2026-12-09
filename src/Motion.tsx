import { useEffect } from 'react'
import './motion.css'

export default function Motion() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const fine = matchMedia('(hover: hover) and (pointer: fine)')
    const animations = new Set<Animation>()
    const play = (element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
      const animation = element.animate(frames, {
        easing: 'cubic-bezier(.2,.75,.24,1)',
        ...options,
      })
      animations.add(animation)
      animation.onfinish = animation.oncancel = () => {
        animations.delete(animation)
      }
    }

    const groups = [
      ['#nosotros h2', '#nosotros .copy', '#nosotros .principles'],
      ['#capacidades h2', '#capacidades .capabilities'],
      ['#productos h2', '#productos .catalog'],
      ['main > section:nth-of-type(5) h2', 'main > section:nth-of-type(5) .values'],
      ['.stages article'],
      ['#contacto h2', '#contacto form'],
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.unobserve(entry.target)
          if (reduced.matches) continue

          const element = entry.target as HTMLElement
          const index = Number(element.dataset.motionIndex)
          const group = Number(element.dataset.motionGroup)
          const start =
            index === 0 && group !== 4
              ? { clipPath: 'inset(0 0 95% 0)', transform: 'translateY(16px)' }
              : {
                  opacity: 0,
                  transform: group === 2 ? 'translateY(16px) scale(.985)' : 'translateY(18px)',
                }

          play(
            entry.target,
            [start, { clipPath: 'inset(0)', opacity: 1, transform: 'none' }],
            { duration: 660, delay: Math.min(index * 80, 240), fill: 'backwards' },
          )
        }
      },
      { threshold: 0.12 },
    )

    groups.forEach((selectors, group) =>
      document.querySelectorAll<HTMLElement>(selectors.join(',')).forEach((element, index) => {
        element.dataset.motionIndex = String(index)
        element.dataset.motionGroup = String(group)
        observer.observe(element)
      }),
    )

    const cleanups = [
      ...document.querySelectorAll<HTMLElement>('.blueprint,.feature,.actions .button'),
    ].map((element) => {
      const magnet = element.matches('.button')
      const surface = (magnet ? element.querySelector('span') : element) as HTMLElement | null
      if (!surface) return () => {}

      let frame = 0
      const reset = () => {
        cancelAnimationFrame(frame)
        surface.style.removeProperty('--mx')
        surface.style.removeProperty('--my')
        surface.style.removeProperty('--rx')
        surface.style.removeProperty('--ry')
      }
      const move = (event: PointerEvent) => {
        if (reduced.matches || !fine.matches || event.pointerType === 'touch') return
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const rect = element.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width - 0.5
          const y = (event.clientY - rect.top) / rect.height - 0.5
          surface.style.setProperty('--mx', `${x * 14}px`)
          surface.style.setProperty('--my', `${y * 10}px`)
          surface.style.setProperty('--rx', `${-y * 10}deg`)
          surface.style.setProperty('--ry', `${x * 12}deg`)
        })
      }

      element.addEventListener('pointermove', move)
      element.addEventListener('pointerleave', reset)
      reduced.addEventListener('change', reset)
      return () => {
        reset()
        element.removeEventListener('pointermove', move)
        element.removeEventListener('pointerleave', reset)
        reduced.removeEventListener('change', reset)
      }
    })

    const catalog = document.querySelector('.feature')
    const updates = new MutationObserver(() => {
      if (!reduced.matches && catalog) {
        catalog
          .querySelectorAll('h3,p,.feature-top')
          .forEach((element, index) =>
            play(
              element,
              [{ opacity: 0.25, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
              { duration: 360, delay: index * 35, fill: 'backwards' },
            ),
          )
      }
    })
    if (catalog) updates.observe(catalog, { subtree: true, childList: true, characterData: true })

    const stop = () => {
      if (reduced.matches) animations.forEach((animation) => animation.cancel())
    }
    reduced.addEventListener('change', stop)

    return () => {
      observer.disconnect()
      updates.disconnect()
      animations.forEach((animation) => animation.cancel())
      reduced.removeEventListener('change', stop)
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [])

  return null
}
