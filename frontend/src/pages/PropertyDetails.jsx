// src/pages/PropertyDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import EnquiryModal from "../components/EnquiryModal";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/properties/${id}`);
        setProperty(res.data);
      } catch (err) {
        console.error("Error fetching property:", err);
      }
    };
    fetchProperty();
  }, [id]);

  if (!property) {
    return <div className="p-6 text-center">Loading property details...</div>;
  }

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      {/* Carousel */}
      <div className="relative w-full h-96 overflow-hidden rounded">
        {property.images && property.images.length > 0 ? (
          <>
            <img
              src={`http://localhost:5000${property.images[currentIndex]}`}
              alt="Property"
              className="w-full h-full object-cover"
            />
            {/* Prev Button */}
            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-700"
            >
              ‹
            </button>
            {/* Next Button */}
            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-700"
            >
              ›
            </button>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            No images available
          </div>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 mt-3 overflow-x-auto">
        {property.images &&
          property.images.map((img, index) => (
            <img
              key={index}
              src={`http://localhost:5000${img}`}
              alt="Thumbnail"
              onClick={() => setCurrentIndex(index)}
              className={`h-20 w-20 object-cover rounded cursor-pointer border ${
                currentIndex === index ? "border-blue-500" : "border-gray-300"
              }`}
            />
          ))}
      </div>

      {/* Property Info */}
      <div className="mt-6">
        <h1 className="text-3xl font-bold">{property.title}</h1>
        <p className="text-xl text-green-600 font-semibold mt-2">
          ₹{property.price}
        </p>
        <p className="text-gray-600 mt-1">{property.location}</p>
        <p className="text-gray-700 mt-4">{property.description}</p>
      </div>

      {/* Enquiry Button */}
      <div className="mt-6">
        <button
          onClick={() => setIsEnquiryOpen(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-500"
        >
          Enquiry
        </button>
      </div>

      {/* Enquiry Modal */}
{isEnquiryOpen && (
  <EnquiryModal
    propertyId={property._id}   // 👈 pass property ID here
    onClose={() => setIsEnquiryOpen(false)}
  />
)}

    </div>
  );
}
