// Screenshot redaction helper for the README screenshots.
//
// Paste into the browser DevTools console on any CS Radar page. It:
//   - auto-blurs dropdowns (client account / project selectors) and email fields
//   - lets you Alt+click (Option+click on Mac) any element to toggle blur on it
//   - re-applies the auto-blur as the page re-renders
// Run `csRadarRedact.off()` in the console to remove all blur.
// Nothing is changed in the database; reloading the page clears everything.

(() => {
  if (window.csRadarRedact) window.csRadarRedact.off()

  const BLUR = 'blur(7px)'
  const AUTO = [
    'select',
    'input[type="email"]',
    '[role="combobox"]',
    '[data-redact]',
  ].join(',')

  const blur = (el) => { el.style.filter = BLUR; el.dataset.csRedacted = '1' }
  const unblur = (el) => { el.style.filter = ''; delete el.dataset.csRedacted }

  const applyAuto = () => document.querySelectorAll(AUTO).forEach(blur)

  const onClick = (e) => {
    if (!e.altKey) return
    e.preventDefault()
    e.stopPropagation()
    const el = e.target
    el.dataset.csRedacted ? unblur(el) : blur(el)
  }

  const observer = new MutationObserver(applyAuto)
  observer.observe(document.body, { childList: true, subtree: true })
  document.addEventListener('click', onClick, true)
  applyAuto()

  window.csRadarRedact = {
    off() {
      observer.disconnect()
      document.removeEventListener('click', onClick, true)
      document.querySelectorAll('[data-cs-redacted]').forEach(unblur)
      delete window.csRadarRedact
    },
  }
  console.log('Redaction on: Alt/Option+click to blur or unblur an element; csRadarRedact.off() to stop.')
})()
