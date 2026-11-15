import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuthStore } from '../store/useAuthStore';
import { useCarUiStore } from '../store/useCarUiStore';

export default function RootLayout() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const favoriteCount = useCarUiStore((state) =>
    user ? (state.favoriteCarIdsByUser[user.id] ?? []).length : 0,
  );

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="navbar-brand">Cars Client</div>
        <nav className="nav-links" style={{ alignItems: 'center' }}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Strona główna
          </NavLink>

          {user && (
            <>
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
            </>
          )}

          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            O aplikacji
          </NavLink>

          {user ? (
            <>
              <span className="favorite-counter">
                Ulubione: {favoriteCount}
              </span>
              <span style={{ color: '#dbeafe', fontWeight: 500 }}>
                {user.userName} ({user.roles.join(', ')})
              </span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleLogout}
              >
                Wyloguj
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Logowanie
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Rejestracja
              </NavLink>
            </>
          )}
        </nav>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}