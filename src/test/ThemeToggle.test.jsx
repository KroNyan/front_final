import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import ThemeToggle from '../components/layout/ThemeToggle.jsx'
import { ThemeProvider } from '../context/ThemeContext.jsx'

function renderToggle() {
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  )
  return screen.getByRole('button', { name: 'Dark theme' })
}

describe('ThemeToggle', () => {
  beforeEach(() => localStorage.clear())

  it('switches the theme and remembers it', async () => {
    const button = renderToggle()

    await userEvent.click(button)

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('"dark"')
  })

  it('starts with the saved theme', () => {
    localStorage.setItem('theme', '"dark"')

    expect(renderToggle()).toHaveAttribute('aria-pressed', 'true')
  })
})
