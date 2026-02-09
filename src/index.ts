import { lucy } from './lib/lucy/orchestrator'
import { blink } from './lib/blink'

// Expose Lucy and Blink to window for debugging or extensions
if (typeof window !== 'undefined') {
  (window as any).lucy = lucy;
  (window as any).blink = blink;
}

export * from './lib/lucy/orchestrator'
export * from './lib/blink'
