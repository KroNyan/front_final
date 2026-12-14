import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getRecipeById } from '../api/recipes.js'
import { FavouritesProvider } from '../context/FavouritesContext.jsx'
import RecipeDetailsPage from '../pages/RecipeDetailsPage.jsx'

vi.mock('../api/recipes.js', () => ({ getRecipeById: vi.fn() }))

const recipe = {
  id: '7',
  title: 'Pancakes',
  image: 'pancakes.jpg',
  category: 'Dessert',
  area: 'American',
  instructions: 'Mix everything.\nBake it.',
  ingredients: [
    { name: 'Flour', measure: '200g' },
    { name: 'Eggs', measure: '2' },
  ],
}

function renderPage() {
  render(
    <FavouritesProvider>
      <MemoryRouter initialEntries={['/recipes/7']}>
        <Routes>
          <Route path="recipes/:id" element={<RecipeDetailsPage />} />
        </Routes>
      </MemoryRouter>
    </FavouritesProvider>,
  )
}

describe('RecipeDetailsPage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.mocked(getRecipeById).mockReset()
  })

  it('shows the recipe after loading', async () => {
    vi.mocked(getRecipeById).mockResolvedValue(recipe)
    renderPage()

    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { level: 1, name: 'Pancakes' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Pancakes' })).toBeInTheDocument()
    expect(screen.getByText('Dessert')).toBeInTheDocument()
    expect(screen.getByText('American')).toBeInTheDocument()
    expect(screen.getByText(/Flour/)).toBeInTheDocument()
  })

  it('shows the preparation steps in the second tab', async () => {
    vi.mocked(getRecipeById).mockResolvedValue(recipe)
    renderPage()

    await userEvent.click(await screen.findByRole('tab', { name: 'Preparation' }))

    expect(screen.getByText('Mix everything.')).toBeInTheDocument()
    expect(screen.getByText('Bake it.')).toBeInTheDocument()
  })

  it('adds the recipe to favourites', async () => {
    vi.mocked(getRecipeById).mockResolvedValue(recipe)
    renderPage()

    const button = await screen.findByRole('button', { name: 'Favourite: Pancakes' })
    await userEvent.click(button)

    expect(button).toHaveAttribute('aria-pressed', 'true')
  })

  it('shows "not found" when the recipe does not exist', async () => {
    vi.mocked(getRecipeById).mockResolvedValue(null)
    renderPage()

    expect(await screen.findByRole('heading', { name: 'Recipe not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to recipes' })).toHaveAttribute('href', '/recipes')
  })

  it('shows an error and loads again after "Try again"', async () => {
    vi.mocked(getRecipeById).mockRejectedValueOnce(new Error('fail'))
    vi.mocked(getRecipeById).mockResolvedValueOnce(recipe)
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the recipe.')

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Pancakes' })).toBeInTheDocument()
  })
})
