import { Link, useRouterState } from '@tanstack/react-router'

export default function NavBar(){
  // Permet de marquer le lien actif
  const pathname = useRouterState({ select: s => s.location.pathname })

  return (
    <nav className="nav">
      <strong> Shop</strong>
      <Link to="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
      <Link to="/catalog" aria-current={pathname === '/catalog' ? 'page' : undefined}>Catalogues</Link>
    </nav>
  )
}
