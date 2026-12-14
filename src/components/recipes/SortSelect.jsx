import { SORT_OPTIONS } from '../../utils/sortRecipes.js'
import styles from './Controls.module.css'

export default function SortSelect({ value, onChange }) {
  return (
    <div className={styles.field}>
      <label htmlFor="recipe-sort">Sort by</label>
      <select id="recipe-sort" value={value} onChange={(event) => onChange(event.target.value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
