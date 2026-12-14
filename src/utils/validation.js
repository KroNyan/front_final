export const MIN_NAME_LENGTH = 2
export const MIN_MESSAGE_LENGTH = 10

// Each function returns an error text, or '' if the value is valid.

export function validateName(name) {
  const value = name.trim()
  if (value === '') return 'Name is required.'
  if (value.length < MIN_NAME_LENGTH) {
    return `Name must be at least ${MIN_NAME_LENGTH} characters.`
  }
  return ''
}

export function validateEmail(email) {
  const value = email.trim()
  if (value === '') return 'Email is required.'
  // something@something.something, no spaces
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return 'Enter a valid email, for example name@example.com.'
  }
  return ''
}

export function validateMessage(message) {
  const value = message.trim()
  if (value === '') return 'Message is required.'
  if (value.length < MIN_MESSAGE_LENGTH) {
    return `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`
  }
  return ''
}

export function validateForm(values) {
  return {
    name: validateName(values.name),
    email: validateEmail(values.email),
    message: validateMessage(values.message),
  }
}

export function isFormValid(errors) {
  return Object.values(errors).every((error) => error === '')
}
