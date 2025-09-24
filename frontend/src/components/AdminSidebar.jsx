import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar() {
  const location = useLocation();

  const links = [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/properties", label: "Properties" },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/payments", label: "Payments" },
    { to: "/admin/feedback", label: "Feedback" },
  ];

  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col p-4">
      <h1 className="text-xl font-bold mb-6">🏠 Admin Panel</h1>

      <nav className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`block px-3 py-2 rounded hover:bg-gray-700 transition ${
              location.pathname === link.to ? "bg-gray-700" : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
