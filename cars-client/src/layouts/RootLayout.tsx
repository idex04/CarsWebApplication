import { NavLink, Outlet } from 'react-router';
import { useCarUiStore } from '../store/useCarUiStore';

export default function RootLayout() {
  const favoriteCount = useCarUiStore((state) => state.favoriteCarIds.length);

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="navbar-brand">Cars Client</div>
        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Strona główna
          </NavLink>
          <NavLink
            to="/cars"
            end
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Samochody
          </NavLink>
          <NavLink
            to="/cars/new"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Dodaj samochód
          </NavLink>
          <span className="favorite-counter">Ulubione: {favoriteCount}</span>
        </nav>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}