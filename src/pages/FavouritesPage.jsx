import RecipeList from '../components/recipes/RecipeList.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import { useFavourites } from '../context/FavouritesContext.jsx'

export default function FavouritesPage() {
  const { favourites } = useFavourites()

  return (
    <>
      <h1>Favourites</h1>
      {favourites.length === 0 ? (
        <EmptyState>You have no favourite recipes yet. Press “Favourite” on a recipe to save it.</EmptyState>
      ) : (
        <RecipeList recipes={favourites} />
      )}
    </>
  )
}
