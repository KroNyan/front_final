import RecipeCard from './RecipeCard.jsx'
import styles from './RecipeList.module.css'

export default function RecipeList({ recipes }) {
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
