import { useEffect, type RefObject } from 'react'
import { currentLayout, prefersReducedMotion } from '../lib/media.ts'

// Source video size and focal point, in video pixels.
const VIDEO_W = 1920
const VIDEO_H = 1080
const FOCUS_X = 1041
const FOCUS_Y = 545
const ZOOM = 0.95
const TARGET_X = 700
const BOTTOM_LIMIT = 956

export function useHeroLayout(
  stageRef: RefObject<HTMLDivElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>,
  bandRef: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    const stage = stageRef.current
    const video = videoRef.current
    const band = bandRef.current
    if (!stage || !video || !band) return

    const place = () => {
      const width = stage.clientWidth
      const height = stage.clientHeight
      if (!width || !height) return
      const unit = Math.min(width / 1280, height / 640)
      const bandHeight = band.getBoundingClientRect().height
      const compact = currentLayout() !== 'desktop'
      const scale = Math.max(
        width / VIDEO_W,
        height / VIDEO_H,
        compact ? Math.max((ZOOM * width) / 1280, height / BOTTOM_LIMIT) : ZOOM * unit,
      )
      const targetX = compact ? (width * TARGET_X) / 1280 : (width - 1280 * unit) / 2 + TARGET_X * unit
      const targetY = bandHeight + 0.375 * (height - bandHeight)
      const left = Math.min(0, Math.max(width - VIDEO_W * scale, targetX - FOCUS_X * scale))
      const top = Math.min(0, Math.max(compact ? height - BOTTOM_LIMIT * scale : -Infinity, targetY - FOCUS_Y * scale))
      Object.assign(video.style, {
        width: `${VIDEO_W * scale}px`,
        height: `${VIDEO_H * scale}px`,
        left: `${left}px`,
        top: `${top}px`,
      })
      video.classList.add('is-placed')
      stage.style.setProperty('--band-h', `${bandHeight}px`)
    }

    if (prefersReducedMotion()) {
      video.removeAttribute('autoplay')
      video.pause()
    }
    place()

    let frame = 0
    const onResize = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }
    addEventListener('resize', onResize, { passive: true })
    const observer = new ResizeObserver(place)
    observer.observe(stage)

    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', onResize)
      observer.disconnect()
    }
  }, [stageRef, videoRef, bandRef])
}
