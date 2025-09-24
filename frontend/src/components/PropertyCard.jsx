import React from "react";
import { Link } from "react-router-dom";

const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 w-80">
      {/* property image */}
      {property.images && property.images.length > 0 && (
        <img
          src={`http://localhost:5000${property.images[0]}`}
          alt={property.title}
          className="w-full h-48 object-cover rounded-xl mb-3"
        />
      )}

      {/* property details */}
      <h2 className="text-xl font-semibold mb-2">{property.title}</h2>
      <p className="text-gray-600 text-sm mb-2">{property.location}</p>
      <p className="text-lg font-bold text-green-600 mb-3">
        ${property.price.toLocaleString()}
      </p>
      <p className="text-gray-500 text-sm line-clamp-2">
        {property.description}
      </p>

      {/* action button */}
      <Link to={`/properties/${property._id}`}>
        <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default PropertyCard;
