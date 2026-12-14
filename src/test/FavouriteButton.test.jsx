import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import FavouriteButton from '../components/favourites/FavouriteButton.jsx'
import { FavouritesProvider } from '../context/FavouritesContext.jsx'
import FavouritesPage from '../pages/FavouritesPage.jsx'

const recipe = { id: '7', title: 'Pancakes', image: 'pancakes.jpg' }

describe('FavouriteButton', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('toggles aria-pressed and saves the recipe on click', async () => {
    render(
      <FavouritesProvider>
        <FavouriteButton recipe={recipe} />
      </FavouritesProvider>,
    )

    const button = screen.getByRole('button', { name: 'Favourite: Pancakes' })
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await userEvent.click(button)

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(JSON.parse(localStorage.getItem('favourites'))).toEqual([recipe])

    await userEvent.click(button)

    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(JSON.parse(localStorage.getItem('favourites'))).toEqual([])
  })
})

describe('FavouritesPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows the empty state when nothing is saved', () => {
    render(
      <FavouritesProvider>
        <MemoryRouter>
          <FavouritesPage />
        </MemoryRouter>
      </FavouritesProvider>,
    )

    expect(screen.getByText(/no favourite recipes yet/i)).toBeInTheDocument()
  })

  it('shows saved recipes', () => {
    localStorage.setItem('favourites', JSON.stringify([recipe]))

    render(
      <FavouritesProvider>
        <MemoryRouter>
          <FavouritesPage />
        </MemoryRouter>
      </FavouritesProvider>,
    )

    expect(screen.getByRole('link', { name: 'Pancakes' })).toBeInTheDocument()
  })
})
