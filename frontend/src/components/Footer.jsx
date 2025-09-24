import { useState } from "react";
import EnquiryModal from "./EnquiryModal";

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <footer className="bg-gray-900 text-white p-6 text-center">
      <p>© 2025 Real Estate Intern. All rights reserved.</p>
      <button
        onClick={() => setIsModalOpen(true)}
        className="mt-3 px-4 py-2 bg-yellow-500 rounded hover:bg-yellow-600"
      >
        Place Enquiry
      </button>

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </footer>
  );
}
