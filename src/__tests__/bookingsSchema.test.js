import { describe, it, expect } from 'vitest'
import { bookingSchema } from '@/lib/bookingsSchema.js'

describe('bookingSchema', () => {
  it('fails with missing required fields', () => {
    const result = bookingSchema.safeParse({
      date: '', time: '', guests: '', name: 'A', email: 'bad', phone: '123'
    })
    expect(result.success).toBe(false)
    const issues = result.error.issues.map(i => i.path.join('.') + ':' + i.message)
    expect(issues.some(s => s.startsWith('date:'))).toBe(true)
    expect(issues.some(s => s.startsWith('time:'))).toBe(true)
    expect(issues.some(s => s.startsWith('guests:'))).toBe(true)
    expect(issues.some(s => s.startsWith('name:'))).toBe(true)
    expect(issues.some(s => s.startsWith('email:'))).toBe(true)
    expect(issues.some(s => s.startsWith('phone:'))).toBe(true)
  })

  it('passes with valid data', () => {
    const result = bookingSchema.safeParse({
      date: '2025-01-05',
      time: '18:00',
      guests: '2',
      name: 'Alice Smith',
      email: 'alice@example.com',
      phone: '0123456789',
      specialRequests: 'Window seat',
    })
    expect(result.success).toBe(true)
  })
})

