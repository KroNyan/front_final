import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <>
      <h1>What shall we cook today?</h1>
      <p>Search recipes, read the instructions and save the ones you like.</p>
      <Link to="/recipes">Browse recipes</Link>
    </>
  )
}
