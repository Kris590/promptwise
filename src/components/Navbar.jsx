import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { user, login, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav
      className={`shadow-lg ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-white text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-bold text-blue-600"
        >
          🚀 PromptWise
        </Link>

        <div className="flex items-center gap-6">

          <Link to="/">Home</Link>

          <Link to="/pricing">Pricing</Link>

          <Link to="/about">About</Link>

          {user && (
            <Link to="/dashboard">
              Dashboard
            </Link>
          )}

          <button
            onClick={toggleTheme}
            className="border px-4 py-2 rounded-xl"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>

          {!user ? (
            <button
              onClick={login}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl"
            >
              Login
            </button>
          ) : (
            <div className="flex items-center gap-3">

              <img
                src={user.photoURL}
                alt="profile"
                className="w-10 h-10 rounded-full"
              />

              <span>{user.displayName}</span>

              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
              >
                Logout
              </button>

            </div>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;