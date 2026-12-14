const BASE_URL = 'https://www.themealdb.com/api/json/v1/1'

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}/${path}`, { signal })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

export function normalizeRecipe(meal) {
  const ingredients = []
  // TheMealDB stores ingredients in 20 numbered fields.
  for (let i = 1; i <= 20; i += 1) {
    const name = meal[`strIngredient${i}`]?.trim()
    if (name) {
      ingredients.push({ name, measure: meal[`strMeasure${i}`]?.trim() ?? '' })
    }
  }

  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory ?? '',
    area: meal.strArea ?? '',
    instructions: meal.strInstructions ?? '',
    ingredients,
  }
}

export async function getCategories(signal) {
  const data = await request('list.php?c=list', signal)
  return (data.meals ?? []).map((meal) => meal.strCategory)
}

export async function getRecipes({ search = '', category = '' } = {}, signal) {
  // The API cannot search and filter at once, so one of them is done here.
  if (category && !search) {
    const data = await request(`filter.php?c=${encodeURIComponent(category)}`, signal)
    return (data.meals ?? []).map((meal) => ({ ...normalizeRecipe(meal), category }))
  }

  const data = await request(`search.php?s=${encodeURIComponent(search)}`, signal)
  const recipes = (data.meals ?? []).map(normalizeRecipe)
  return category ? recipes.filter((recipe) => recipe.category === category) : recipes
}

export async function getRecipeById(id, signal) {
  const data = await request(`lookup.php?i=${encodeURIComponent(id)}`, signal)
  // For an unknown id the API returns null or a string instead of an array.
  return Array.isArray(data.meals) ? normalizeRecipe(data.meals[0]) : null
}
