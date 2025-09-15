// Vitest + Testing Library setup (JS only)
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Ensure DOM is reset between tests
afterEach(() => {
  cleanup()
})

// Polyfill matchMedia for components using it
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {}, // deprecated
    removeListener: () => {}, // deprecated
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})

// Provide safe defaults for booking API in tests; tests can override with vi.fn()
window.fetchAPI = (date) => []
window.submitAPI = () => true
