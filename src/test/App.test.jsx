import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'
import { FavouritesProvider } from '../context/FavouritesContext.jsx'
import { ThemeProvider } from '../context/ThemeContext.jsx'

describe('App navigation', () => {
  it('opens a page from the menu', async () => {
    render(
      <ThemeProvider>
        <FavouritesProvider>
          <MemoryRouter>
            <App />
          </MemoryRouter>
        </FavouritesProvider>
      </ThemeProvider>,
    )

    await userEvent.click(screen.getByRole('link', { name: 'Favourites' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Favourites' })).toBeInTheDocument()
  })
})
