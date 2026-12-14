import { describe, expect, it } from 'vitest'
import {
  isFormValid,
  validateEmail,
  validateForm,
  validateMessage,
  validateName,
} from '../utils/validation.js'

describe('validateName', () => {
  it('accepts a normal name', () => {
    expect(validateName('Anna')).toBe('')
  })

  it('rejects an empty name and spaces only', () => {
    expect(validateName('')).not.toBe('')
    expect(validateName('   ')).not.toBe('')
  })

  it('rejects a name that is too short', () => {
    expect(validateName('A')).not.toBe('')
  })
})

describe('validateEmail', () => {
  it('accepts a valid email', () => {
    expect(validateEmail('anna@example.com')).toBe('')
  })

  it('rejects an empty email', () => {
    expect(validateEmail('')).not.toBe('')
  })

  it('rejects wrong formats', () => {
    expect(validateEmail('anna')).not.toBe('')
    expect(validateEmail('anna@example')).not.toBe('')
    expect(validateEmail('anna @example.com')).not.toBe('')
  })
})

describe('validateMessage', () => {
  it('accepts a long enough message', () => {
    expect(validateMessage('Great app, thank you!')).toBe('')
  })

  it('rejects an empty or short message', () => {
    expect(validateMessage('')).not.toBe('')
    expect(validateMessage('Hi')).not.toBe('')
  })
})

describe('validateForm and isFormValid', () => {
  it('returns no errors for valid values', () => {
    const errors = validateForm({
      name: 'Anna',
      email: 'anna@example.com',
      message: 'Great app, thank you!',
    })
    expect(isFormValid(errors)).toBe(true)
  })

  it('returns an error for each wrong field', () => {
    const errors = validateForm({ name: '', email: 'bad', message: '' })
    expect(errors.name).not.toBe('')
    expect(errors.email).not.toBe('')
    expect(errors.message).not.toBe('')
    expect(isFormValid(errors)).toBe(false)
  })
})
