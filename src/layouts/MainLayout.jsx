import { useState } from "react";
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import "../App.css";
import "../pages/Auth.css";

const navigation = [
  { to: "/", label: "Overview", end: true },
  { to: "/weather", label: "Weather" },
  { to: "/crops", label: "Crop library" },
  { to: "/planting-calendar", label: "Planting calendar" },
  { to: "/farms", label: "My farms" },
  { to: "/planting-plans", label: "Planting plans" },
];

function MainLayout() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLoggingOut(true);
    setLogoutError("");

    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setLogoutError(err.message || "Could not log out. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <Link className="brand-lockup" to="/" aria-label="AgriCast overview">
          <img src="/favicon.svg" alt="" />
          <span>
            <span className="brand-name">AgriCast</span>
            <span className="brand-caption">FARM PLANNING</span>
          </span>
        </Link>

        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {!loading && (
          <div className="topbar-account">
            {isAuthenticated ? (
              <>
                <span className="topbar-user">
                  <span className="topbar-avatar" aria-hidden="true">
                    {(user?.username || "F").slice(0, 1).toUpperCase()}
                  </span>
                  <span>{user.username}</span>
                </span>
                <button
                  type="button"
                  className="nav-logout"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  {loggingOut ? "Signing out..." : "Sign out"}
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Log in</Link>
                <Link to="/signup" className="topbar-signup">
                  Sign up
                </Link>
              </>
            )}
            {logoutError && (
              <p className="topbar-error" role="alert">
                {logoutError}
              </p>
            )}
          </div>
        )}
      </header>

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
