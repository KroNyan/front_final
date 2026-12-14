import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import FeedbackPage from '../pages/FeedbackPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

describe('FeedbackPage', () => {
  it('has a disabled button while the form is empty', () => {
    render(<FeedbackPage />)

    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()
  })

  it('shows an error under the field after leaving it empty', async () => {
    render(<FeedbackPage />)

    await userEvent.click(screen.getByLabelText('Email'))
    await userEvent.type(screen.getByLabelText('Email'), 'wrong')
    await userEvent.tab()

    expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()
  })

  it('enables the button and shows success after a valid submit', async () => {
    render(<FeedbackPage />)

    await userEvent.type(screen.getByLabelText('Name'), 'Anna')
    await userEvent.type(screen.getByLabelText('Email'), 'anna@example.com')
    await userEvent.type(screen.getByLabelText('Message'), 'Great app, thank you!')

    const button = screen.getByRole('button', { name: 'Send' })
    expect(button).toBeEnabled()

    await userEvent.click(button)

    expect(screen.getByRole('status')).toHaveTextContent(/thank you/i)
    expect(screen.getByLabelText('Name')).toHaveValue('')
    expect(button).toBeDisabled()
  })
})

describe('NotFoundPage', () => {
  it('has a link to the home page', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
  })
})
