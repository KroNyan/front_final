import { useState } from 'react'
import { isFormValid, validateForm } from '../utils/validation.js'
import styles from './FeedbackPage.module.css'

const EMPTY_VALUES = { name: '', email: '', message: '' }
const NOT_TOUCHED = { name: false, email: false, message: false }

export default function FeedbackPage() {
  const [values, setValues] = useState(EMPTY_VALUES)
  const [touched, setTouched] = useState(NOT_TOUCHED)
  const [submitted, setSubmitted] = useState(false)

  // Errors are calculated on every render from the current values.
  const errors = validateForm(values)
  const valid = isFormValid(errors)

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    setSubmitted(false)
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched({ ...touched, [name]: true })
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!valid) return
    setValues(EMPTY_VALUES)
    setTouched(NOT_TOUCHED)
    setSubmitted(true)
  }

  // Show the error only after the user has left the field.
  function errorFor(field) {
    return touched[field] ? errors[field] : ''
  }

  return (
    <section className={styles.page}>
      <h1>Feedback</h1>
      <p>Tell us what you think about Recipe Finder.</p>

      {submitted && (
        <p className={styles.success} role="status">
          Thank you! Your message has been sent.
        </p>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="feedback-name">Name</label>
          <input
            id="feedback-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errorFor('name') !== ''}
            aria-describedby="feedback-name-error"
          />
          <p id="feedback-name-error" className={styles.error} aria-live="polite">
            {errorFor('name')}
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="feedback-email">Email</label>
          <input
            id="feedback-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errorFor('email') !== ''}
            aria-describedby="feedback-email-error"
          />
          <p id="feedback-email-error" className={styles.error} aria-live="polite">
            {errorFor('email')}
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="feedback-message">Message</label>
          <textarea
            id="feedback-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errorFor('message') !== ''}
            aria-describedby="feedback-message-error"
          />
          <p id="feedback-message-error" className={styles.error} aria-live="polite">
            {errorFor('message')}
          </p>
        </div>

        <button className={styles.button} type="submit" disabled={!valid}>
          Send
        </button>
      </form>
    </section>
  )
}
