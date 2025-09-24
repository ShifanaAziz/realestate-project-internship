// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("userToken");

  const handleBrowseClick = () => {
    if (token) {
      navigate("/properties"); // If logged in
    } else {
      navigate("/login"); // If not logged in
    }
  };

  const handleAuthClick = () => {
    if (token) {
      // Sign out
      localStorage.removeItem("userToken");
      navigate("/"); // back to home
    } else {
      // Go to sign in
      navigate("/login");
    }
  };

  return (
    <div
      className="h-screen flex flex-col items-center justify-center bg-cover bg-center text-white relative"
      style={{ backgroundImage: "url('/Home.img.jpg')" }} // ✅ place Home.img.jpg inside /public
    >
      {/* ✅ Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/10"></div>

      {/* ✅ Sign In / Sign Out button (top-right) */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={handleAuthClick}
          className="rounded bg-white/20 px-4 py-2 font-semibold hover:bg-white/30 backdrop-blur-md"
        >
          {token ? "Sign Out" : "Sign In"}
        </button>
      </div>

      {/* ✅ Hero content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Find Your Dream Property
        </h1>
        <p className="mb-8 text-lg md:text-xl text-gray-200">
          Explore the best properties around you with just one click.
        </p>
        <button
          onClick={handleBrowseClick}
          className="rounded bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-500"
        >
          Browse Properties
        </button>
      </div>
    </div>
  );
}
