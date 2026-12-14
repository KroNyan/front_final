import { memo } from 'react'
import RecipeCard from './RecipeCard.jsx'
import styles from './RecipeList.module.css'

function RecipeList({ recipes }) {
  return (
    <ul className={styles.grid}>
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  )
}

// The list is redrawn only when it gets a different array.
export default memo(RecipeList)
