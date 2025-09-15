import React from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '@/components/theme-provider.jsx'
import { CartProvider } from '@/context/cart-context.jsx'
import { AuthProvider } from '@/context/auth-context.jsx'

function Providers({ children }) {
  return (
    <MemoryRouter>
      <ThemeProvider defaultTheme="light">
        <CartProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </CartProvider>
      </ThemeProvider>
    </MemoryRouter>
  )
}

export function renderWithProviders(ui, options) {
  return render(ui, { wrapper: Providers, ...options })
}

export * from '@testing-library/react'
