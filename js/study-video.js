const demo = document.querySelector('video.study-video')
if (demo) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  if (!reducedMotion.matches) {
    // Browsers can require a manual start even for muted video.
    demo.play().catch(() => {})
  }
  reducedMotion.addEventListener('change', event => {
    if (event.matches) demo.pause()
  })
}
