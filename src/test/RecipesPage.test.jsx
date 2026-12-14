import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getCategories, getRecipes } from '../api/recipes.js'
import { FavouritesProvider } from '../context/FavouritesContext.jsx'
import RecipesPage from '../pages/RecipesPage.jsx'

// The tests must not depend on the internet, so the API is replaced.
vi.mock('../api/recipes.js', () => ({ getCategories: vi.fn(), getRecipes: vi.fn() }))

const all = [
  { id: '1', title: 'Soup', image: 'soup.jpg' },
  { id: '2', title: 'Apple pie', image: 'pie.jpg' },
]

function renderPage() {
  render(
    <FavouritesProvider>
      <MemoryRouter>
        <RecipesPage />
      </MemoryRouter>
    </FavouritesProvider>,
  )
}

const shownTitles = () => screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)

describe('RecipesPage', () => {
  beforeEach(() => {
    getCategories.mockResolvedValue(['Dessert'])
    getRecipes.mockImplementation(async ({ search, category }) => {
      if (search === 'zzz') return []
      return category === 'Dessert' ? [all[1]] : all
    })
  })

  it('filters by category', async () => {
    renderPage()
    await screen.findByRole('option', { name: 'Dessert' })

    await userEvent.selectOptions(screen.getByLabelText('Category'), 'Dessert')

    expect(await screen.findByRole('link', { name: 'Apple pie' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Soup' })).not.toBeInTheDocument()
  })

  it('sorts the list by title', async () => {
    renderPage()
    await screen.findByRole('link', { name: 'Soup' })

    await userEvent.selectOptions(screen.getByLabelText('Sort by'), 'az')

    expect(shownTitles()).toEqual(['Apple pie', 'Soup'])
  })

  it('shows an empty state when nothing is found', async () => {
    renderPage()

    await userEvent.type(screen.getByLabelText('Search'), 'zzz')

    expect(await screen.findByText('No recipes found.')).toBeInTheDocument()
  })
})
