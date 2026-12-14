import { useFavourites } from '../../context/FavouritesContext.jsx'
import styles from './FavouriteButton.module.css'

export default function FavouriteButton({ recipe }) {
  const { isFavourite, toggleFavourite } = useFavourites()
  const active = isFavourite(recipe.id)

  return (
    <button
      type="button"
      className={active ? `${styles.button} ${styles.active}` : styles.button}
      aria-pressed={active}
      aria-label={`Favourite: ${recipe.title}`}
      onClick={() => toggleFavourite(recipe)}
    >
      <span aria-hidden="true">{active ? '♥' : '♡'}</span> Favourite
    </button>
  )
}
