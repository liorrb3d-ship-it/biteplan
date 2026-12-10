export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed'

/** Last-resort copy for browsers or frames without the async clipboard API. */
function legacyCopy(text: string): boolean {
  const el = document.createElement('textarea')
  el.value = text
  el.setAttribute('readonly', '')
  el.style.cssText = 'position:fixed;top:0;opacity:0'
  document.body.appendChild(el)
  el.select()
  const ok = document.execCommand('copy')
  el.remove()
  return ok
}

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return legacyCopy(text)
  }
}

/** Native share sheet on touch devices, otherwise (or if sharing is blocked) copy to the clipboard. */
export async function shareText(title: string, text: string): Promise<ShareResult> {
  const touch = window.matchMedia('(pointer: coarse)').matches
  if (touch && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text })
      return 'shared'
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelled'
      // Not allowed here (e.g. inside a frame): fall back to the clipboard.
    }
  }
  return (await copy(text)) ? 'copied' : 'failed'
}
