import { describe, expect, it } from 'vitest'
import { sortRecipes } from '../utils/sortRecipes.js'

const recipes = [{ title: 'Soup' }, { title: 'Apple pie' }, { title: 'Pancakes' }]
const titles = (list) => list.map((recipe) => recipe.title)

describe('sortRecipes', () => {
  it('sorts by title in both directions', () => {
    expect(titles(sortRecipes(recipes, 'az'))).toEqual(['Apple pie', 'Pancakes', 'Soup'])
    expect(titles(sortRecipes(recipes, 'za'))).toEqual(['Soup', 'Pancakes', 'Apple pie'])
  })

  it('does not change the original array', () => {
    sortRecipes(recipes, 'az')

    expect(titles(recipes)).toEqual(['Soup', 'Apple pie', 'Pancakes'])
  })
})
