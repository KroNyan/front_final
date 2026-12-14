import { describe, expect, it } from 'vitest'
import { normalizeRecipe } from '../api/recipes.js'

describe('normalizeRecipe', () => {
  it('collects only the filled ingredient fields', () => {
    const recipe = normalizeRecipe({
      idMeal: '1',
      strMeal: 'Omelette',
      strIngredient1: 'Eggs',
      strMeasure1: '2',
      strIngredient2: '  ',
      strIngredient3: null,
    })

    expect(recipe.ingredients).toEqual([{ name: 'Eggs', measure: '2' }])
  })
})
