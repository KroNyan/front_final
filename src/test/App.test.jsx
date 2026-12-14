import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('App navigation', () => {
  it('opens a page from the menu', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await userEvent.click(screen.getByRole('link', { name: 'Favourites' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Favourites' })).toBeInTheDocument()
  })
})
