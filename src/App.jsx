// App.jsx
import { Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import NavBar from './components/NavBar'
import ThemeToggle from './components/ThemeToggle'
import './index.css'

export default function App() {
  return (
    <div className="app">
      <header className="container header">
        <NavBar />
        <ThemeToggle />
      </header>

      <main className="container">
        <Outlet />
      </main>

      {/* ✔️ bon composant devtools */}
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  )
}
