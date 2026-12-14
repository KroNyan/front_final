import { useCallback } from 'react'
import { getRecipes } from '../api/recipes.js'
import RecipeList from '../components/recipes/RecipeList.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loader from '../components/ui/Loader.jsx'
import { useFetch } from '../hooks/useFetch.js'

export default function RecipesPage() {
  const fetchRecipes = useCallback((signal) => getRecipes({}, signal), [])
  const { data, loading, error, reload } = useFetch(fetchRecipes)

  return (
    <>
      <h1>Recipes</h1>
      {loading && <Loader />}
      {error && <ErrorMessage message="Could not load recipes." onRetry={reload} />}
      {data?.length === 0 && <EmptyState>No recipes found.</EmptyState>}
      {data?.length > 0 && <RecipeList recipes={data} />}
    </>
  )
}
