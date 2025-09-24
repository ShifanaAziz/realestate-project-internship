// src/pages/admin/AdminDashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// --- Reusable Components ---
const SidebarItem = ({ label, isActive, onClick }) => (
  <li
    className={`p-4 cursor-pointer hover:bg-gray-700 ${
      isActive ? "bg-gray-700" : ""
    }`}
    onClick={onClick}
  >
    {label}
  </li>
);

const PropertyCard = ({ property, onEdit, onDelete }) => (
  <li className="flex justify-between items-center bg-white p-4 rounded shadow">
    <div>
      <h2 className="font-bold">{property.title}</h2>
      <p className="text-gray-600">₹{property.price}</p>
      <p className="text-gray-500">{property.location}</p>
      <p className="text-gray-400 text-sm">{property.description}</p>
    </div>
    <div className="flex space-x-2">
      <button
        onClick={() => onEdit(property)}
        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-500"
      >
        Edit
      </button>
      <button
        onClick={() => onDelete(property._id)}
        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-500"
      >
        Delete
      </button>
    </div>
  </li>
);

const UserCard = ({ user, onDelete }) => (
  <li className="flex justify-between items-center bg-white p-4 rounded shadow">
    <div>
      <h2 className="font-bold">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>
    </div>
    <button
      onClick={() => onDelete(user._id)}
      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-500"
    >
      Delete
    </button>
  </li>
);

// --- Main Component ---
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("properties");
  const [properties, setProperties] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
  });
  const [images, setImages] = useState([]);
  const [editingProperty, setEditingProperty] = useState(null);
  const navigate = useNavigate();

  // Fetch data based on active tab
  useEffect(() => {
    if (activeTab === "properties") fetchProperties();
    if (activeTab === "users") fetchUsers();
  }, [activeTab]);

  // --- API CALLS ---
  const fetchProperties = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/properties");
      setProperties(data);
    } catch (err) {
      console.error("Error fetching properties:", err);
    }
  };

const fetchUsers = async () => {
  try {
    const token = localStorage.getItem("adminToken");
    const { data } = await axios.get("http://localhost:5000/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(data);
  } catch (err) {
    console.error("Error fetching users:", err);
  }
};


  const submitProperty = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    for (let img of images) formData.append("images", img);

    try {
      if (editingProperty) {
        // Update
       const token = localStorage.getItem("adminToken");
await axios.put(
  `http://localhost:5000/api/admin/properties/${editingProperty._id}`,
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  }
);

      } else {
        // Add
       const token = localStorage.getItem("adminToken");

await axios.post("http://localhost:5000/api/admin/properties", formData, {
  headers: {
    "Content-Type": "multipart/form-data",
    Authorization: `Bearer ${token}`,
  },
});

      }

      resetForm();
      fetchProperties();
    } catch (err) {
      console.error("Error saving property:", err);
    }
  };

  const deleteProperty = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/properties/${id}`);
      fetchProperties();
    } catch (err) {
      console.error("Error deleting property:", err);
    }
  };

const deleteUser = async (id) => {
  try {
    const token = localStorage.getItem("adminToken");
    await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    fetchUsers(); 
  } catch (err) {
    console.error("Error deleting user:", err);
  }
};


  // --- FORM HELPERS ---
  const startEdit = (property) => {
    setEditingProperty(property);
    setForm({
      title: property.title,
      description: property.description,
      price: property.price,
      location: property.location,
    });
    setImages([]);
  };

  const resetForm = () => {
    setEditingProperty(null);
    setForm({ title: "", description: "", price: "", location: "" });
    setImages([]);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");
    navigate("/admin/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-gray-700">
          Admin Panel
        </div>
        <nav className="flex-1">
          <ul>
            <SidebarItem
              label="Manage Properties"
              isActive={activeTab === "properties"}
              onClick={() => setActiveTab("properties")}
            />
            <SidebarItem
              label="Manage Users"
              isActive={activeTab === "users"}
              onClick={() => setActiveTab("users")}
            />
          </ul>
        </nav>
        <button
          onClick={handleLogout}
          className="p-4 bg-red-600 hover:bg-red-500 text-center"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* --- Manage Properties --- */}
        {activeTab === "properties" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Manage Properties</h1>

            {/* Form */}
            <form onSubmit={submitProperty} className="mb-6 space-y-4">
              <input
                type="text"
                placeholder="Property Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded border px-3 py-2"
                required
              />
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full rounded border px-3 py-2"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full rounded border px-3 py-2"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded border px-3 py-2"
                required
              />
              <input
                type="file"
                multiple
                onChange={(e) => setImages(e.target.files)}
                className="w-full"
              />

              <div>
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500"
                >
                  {editingProperty ? "Update Property" : "Add Property"}
                </button>
                {editingProperty && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Property List */}
            <ul className="space-y-4">
              {properties.map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  onEdit={startEdit}
                  onDelete={deleteProperty}
                />
              ))}
            </ul>
          </div>
        )}

        {/* --- Manage Users --- */}
        {activeTab === "users" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Manage Users</h1>
            <ul className="space-y-4">
              {users.map((user) => (
                <UserCard key={user._id} user={user} onDelete={deleteUser} />
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
