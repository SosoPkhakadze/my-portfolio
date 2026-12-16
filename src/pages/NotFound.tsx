import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <main className="shell missing">
      <h1>Page not found</h1>
      <Link className="action" to="/">
        Back to Soso’s portfolio
      </Link>
    </main>
  )
}
