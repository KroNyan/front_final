import { Link } from 'react-router-dom'
import FavouriteButton from '../favourites/FavouriteButton.jsx'
import styles from './RecipeCard.module.css'

export default function RecipeCard({ recipe }) {
  return (
    <article className={styles.card}>
      {/* The title below names the recipe, so the picture is decorative. */}
      <img className={styles.image} src={recipe.image} alt="" loading="lazy" />
      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
        </h2>
        <FavouriteButton recipe={recipe} />
      </div>
    </article>
  )
}
