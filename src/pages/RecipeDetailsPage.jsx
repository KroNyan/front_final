import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getRecipeById } from '../api/recipes.js'
import FavouriteButton from '../components/favourites/FavouriteButton.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Tabs from '../components/tabs/Tabs.jsx'
import Loader from '../components/ui/Loader.jsx'
import { useFetch } from '../hooks/useFetch.js'
import styles from './RecipeDetailsPage.module.css'

export default function RecipeDetailsPage() {
  const { id } = useParams()

  // A new function is created only when the id changes, so useFetch loads again.
  const fetchRecipe = useCallback((signal) => getRecipeById(id, signal), [id])
  const { data: recipe, loading, error, reload } = useFetch(fetchRecipe)

  if (loading) return <Loader />

  if (error) {
    return <ErrorMessage message="Could not load the recipe." onRetry={reload} />
  }

  if (!recipe) {
    return (
      <>
        <h1>Recipe not found</h1>
        <EmptyState>There is no recipe with this id.</EmptyState>
        <Link to="/recipes">Back to recipes</Link>
      </>
    )
  }

  // The instructions come as one text, so split it into paragraphs.
  const steps = recipe.instructions.split(/\r?\n/).filter((line) => line.trim() !== '')

  return (
    <article className={styles.page}>
      <Link to="/recipes">← Back to recipes</Link>
      <h1 className={styles.title}>{recipe.title}</h1>

      <div className={styles.layout}>
        <img className={styles.image} src={recipe.image} alt={recipe.title} />

        <div>
          <dl className={styles.facts}>
            <dt>Category</dt>
            <dd>{recipe.category}</dd>
            <dt>Cuisine</dt>
            <dd>{recipe.area}</dd>
          </dl>
          <FavouriteButton recipe={recipe} />
        </div>
      </div>

      <Tabs defaultValue="ingredients">
        <Tabs.List label="Recipe details">
          <Tabs.Tab value="ingredients">Ingredients</Tabs.Tab>
          <Tabs.Tab value="preparation">Preparation</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="ingredients">
          <ul className={styles.ingredients}>
            {recipe.ingredients.map((item, index) => (
              <li key={`${item.name}-${index}`}>
                {item.measure} {item.name}
              </li>
            ))}
          </ul>
        </Tabs.Panel>

        <Tabs.Panel value="preparation">
          {steps.map((step, index) => (
            <p key={index}>{step}</p>
          ))}
        </Tabs.Panel>
      </Tabs>
    </article>
  )
}
