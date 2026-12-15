import { Link } from 'react-router-dom'
import KitchenTimer from '../components/home/KitchenTimer.jsx'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <>
      <div className={styles.hero}>
        <h1>What shall we cook today?</h1>
        <p>Search recipes, read the instructions and save the ones you like.</p>
        <Link to="/recipes" className={styles.action}>
          Browse recipes
        </Link>
      </div>
      <KitchenTimer />
    </>
  )
}
