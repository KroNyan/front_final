import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'

// These pages are downloaded only when the user opens them.
const RecipesPage = lazy(() => import('./pages/RecipesPage.jsx'))
const RecipeDetailsPage = lazy(() => import('./pages/RecipeDetailsPage.jsx'))
const FavouritesPage = lazy(() => import('./pages/FavouritesPage.jsx'))
const FeedbackPage = lazy(() => import('./pages/FeedbackPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recipes" element={<RecipesPage />} />
        <Route path="recipes/:id" element={<RecipeDetailsPage />} />
        <Route path="favourites" element={<FavouritesPage />} />
        <Route path="feedback" element={<FeedbackPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
