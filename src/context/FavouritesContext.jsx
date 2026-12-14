import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const FavouritesContext = createContext(null)

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useLocalStorage('favourites', [])

  const isFavourite = useCallback(
    (id) => favourites.some((item) => item.id === id),
    [favourites],
  )

  // Add the recipe if it is not saved yet, otherwise remove it.
  // Only id, title and image are stored.
  const toggleFavourite = useCallback(
    (recipe) => {
      setFavourites((current) => {
        if (current.some((item) => item.id === recipe.id)) {
          return current.filter((item) => item.id !== recipe.id)
        }
        return [...current, { id: recipe.id, title: recipe.title, image: recipe.image }]
      })
    },
    [setFavourites],
  )

  const value = useMemo(
    () => ({ favourites, isFavourite, toggleFavourite }),
    [favourites, isFavourite, toggleFavourite],
  )

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>
}

export function useFavourites() {
  const context = useContext(FavouritesContext)
  if (context === null) {
    throw new Error('useFavourites must be used inside FavouritesProvider')
  }
  return context
}
