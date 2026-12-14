import { Suspense } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import Loader from '../ui/Loader.jsx'
import styles from './Layout.module.css'
import ThemeToggle from './ThemeToggle.jsx'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/feedback', label: 'Feedback' },
]

export default function Layout() {
  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <header className={styles.header}>
        <span className={styles.logo}>Recipe Finder</span>
        <nav aria-label="Main">
          <ul className={styles.menu}>
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={styles.link} end={link.to === '/'}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </header>
      <main id="main" className={styles.main} tabIndex={-1}>
        {/* The header stays visible while a page is loading. */}
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  )
}
