import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("userToken");

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link
        to="/"
        className="text-xl font-bold text-indigo-600 hover:text-indigo-800"
      >
        RealEstate
      </Link>

      {/* Menu Links */}
      <div className="space-x-6">
        <Link
          to="/"
          className="text-gray-700 hover:text-indigo-600 transition-colors"
        >
          Home
        </Link>
        <Link
          to="/properties"
          className="text-gray-700 hover:text-indigo-600 transition-colors"
        >
          Properties
        </Link>

        {!token ? (
          <>
            <Link
              to="/login"
              className="text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Log Out
          </button>
        )}
      </div>
    </nav>
  );
}
