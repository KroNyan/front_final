import { useTheme } from '../../context/ThemeContext.jsx'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      className={styles.button}
      aria-pressed={theme === 'dark'}
      onClick={toggleTheme}
    >
      Dark theme
    </button>
  )
}
