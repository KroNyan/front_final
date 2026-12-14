import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import RecipeCard from '../components/recipes/RecipeCard.jsx'
import { FavouritesProvider } from '../context/FavouritesContext.jsx'

describe('RecipeCard', () => {
  it('links to the recipe page', () => {
    render(
      <FavouritesProvider>
        <MemoryRouter>
          <RecipeCard recipe={{ id: '7', title: 'Pancakes', image: 'pancakes.jpg' }} />
        </MemoryRouter>
      </FavouritesProvider>,
    )

    expect(screen.getByRole('link', { name: 'Pancakes' })).toHaveAttribute('href', '/recipes/7')
  })
})
