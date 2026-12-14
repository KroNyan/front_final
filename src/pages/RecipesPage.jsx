import { useCallback, useState } from 'react'
import { getCategories, getRecipes } from '../api/recipes.js'
import CategoryFilter from '../components/recipes/CategoryFilter.jsx'
import RecipeList from '../components/recipes/RecipeList.jsx'
import SearchBar from '../components/recipes/SearchBar.jsx'
import SortSelect from '../components/recipes/SortSelect.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loader from '../components/ui/Loader.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { sortRecipes } from '../utils/sortRecipes.js'
import styles from './RecipesPage.module.css'

export default function RecipesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [order, setOrder] = useState('default')

  const categories = useFetch(getCategories)

  // A new function is created only when the query changes, so useFetch loads again.
  const fetchRecipes = useCallback(
    (signal) => getRecipes({ search: search.trim(), category }, signal),
    [search, category],
  )
  const { data, loading, error, reload } = useFetch(fetchRecipes)

  return (
    <>
      <h1>Recipes</h1>

      <div className={styles.controls}>
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          categories={categories.data ?? []}
          value={category}
          onChange={setCategory}
          disabled={categories.loading}
        />
        <SortSelect value={order} onChange={setOrder} />
      </div>

      {categories.error && (
        <ErrorMessage message="Could not load categories." onRetry={categories.reload} />
      )}

      {loading && <Loader />}
      {error && <ErrorMessage message="Could not load recipes." onRetry={reload} />}
      {data?.length === 0 && <EmptyState>No recipes found.</EmptyState>}
      {data?.length > 0 && <RecipeList recipes={sortRecipes(data, order)} />}
    </>
  )
}
