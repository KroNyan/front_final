import styles from './Controls.module.css'

export default function CategoryFilter({ categories, value, onChange, disabled }) {
  return (
    <div className={styles.field}>
      <label htmlFor="recipe-category">Category</label>
      <select
        id="recipe-category"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  )
}
