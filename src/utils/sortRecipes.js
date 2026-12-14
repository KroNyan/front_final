export const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'az', label: 'Title: A to Z' },
  { value: 'za', label: 'Title: Z to A' },
]

// Returns a new array, so the original data is never changed.
export function sortRecipes(recipes, order) {
  if (order === 'default') return recipes
  const direction = order === 'za' ? -1 : 1
  return [...recipes].sort((a, b) => direction * a.title.localeCompare(b.title))
}
