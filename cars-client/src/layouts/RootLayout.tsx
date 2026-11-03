import { NavLink, Outlet } from 'react-router';

export default function RootLayout() {
  return (
    <div className="app-container">
      <header className="navbar">
        <div className="navbar-brand">Cars Client</div>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Strona główna
          </NavLink>
          <NavLink to="/cars" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Samochody
          </NavLink>
          <NavLink to="/cars/new" className={({ isActive }) => (isActive ? 'active' : '')}>
            Dodaj samochód
          </NavLink>
        </nav>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}