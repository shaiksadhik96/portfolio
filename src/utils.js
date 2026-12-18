/** Smooth-scroll to a section id (uses Lenis when active). */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.lenis) window.lenis.scrollTo(el, { offset: -90 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
export const scrollTop = () => (window.lenis ? window.lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))
