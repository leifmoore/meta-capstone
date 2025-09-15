import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { renderWithProviders, screen, within } from '@/test-utils.jsx'

// Mock DatePicker to a simple button that picks a fixed date
vi.mock('@/components/DatePicker', () => ({
  DatePicker: ({ onChange }) => (
    <button aria-label="Pick date" onClick={() => onChange('2025-01-05')}>
      Pick 2025-01-05
    </button>
  ),
}))

import TableBookingFlow from '@/components/forms/TableBookingFlow.jsx'

describe('TableBookingFlow', () => {
  beforeEach(() => {
    // Reset and stub booking API globals for each test
    window.fetchAPI = vi.fn(() => ['18:00', '18:30'])
    window.submitAPI = vi.fn(() => true)
  })

  it('shows validation errors on Continue with missing date/time', async () => {
    renderWithProviders(<TableBookingFlow />)
    await userEvent.click(screen.getByRole('button', { name: /continue/i }))

    expect(await screen.findByText(/Date is required/i)).toBeInTheDocument()
    expect(screen.getByText(/Time is required/i)).toBeInTheDocument()
  })

  it('loads times from fetchAPI when a date is picked and advances to step 2', async () => {
    renderWithProviders(<TableBookingFlow />)

    // Pick a date via mocked DatePicker
    await userEvent.click(screen.getByRole('button', { name: /pick date/i }))
    expect(window.fetchAPI).toHaveBeenCalled()

    // Times from mocked API should appear
    const t18 = await screen.findByRole('button', { name: '18:00' })
    const t1830 = screen.getByRole('button', { name: '18:30' })
    expect(t18).toBeInTheDocument()
    expect(t1830).toBeInTheDocument()

    // Select a time and continue
    await userEvent.click(t18)
    await userEvent.click(screen.getByRole('button', { name: /continue/i }))

    // Step 2 fields visible
    expect(await screen.findByLabelText(/Full Name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Phone Number/i)).toBeInTheDocument()
  })

  it('submits successfully and shows confirmation (step 4)', async () => {
    renderWithProviders(<TableBookingFlow />)

    // Step 1
    await userEvent.click(screen.getByRole('button', { name: /pick date/i }))
    await userEvent.click(await screen.findByRole('button', { name: '18:00' }))
    await userEvent.click(screen.getByRole('button', { name: /continue/i }))

    // Step 2
    await userEvent.type(screen.getByLabelText(/Full Name/i), 'Alice Smith')
    await userEvent.type(screen.getByLabelText(/Email/i), 'alice@example.com')
    await userEvent.type(screen.getByLabelText(/Phone Number/i), '0123456789')
    await userEvent.click(screen.getByRole('button', { name: /confirm booking/i }))

    // Step 4 confirmation
    expect(await screen.findByText(/Booking Confirmed/i)).toBeInTheDocument()
    expect(window.submitAPI).toHaveBeenCalled()
  })
})
