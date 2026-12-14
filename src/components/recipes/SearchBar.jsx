import styles from './Controls.module.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.field}>
      <label htmlFor="recipe-search">Search</label>
      <input
        id="recipe-search"
        type="search"
        placeholder="For example, chicken"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
