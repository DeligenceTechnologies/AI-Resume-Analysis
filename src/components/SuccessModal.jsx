import React from 'react';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';

// SuccessModal component for displaying successful application submission
const SuccessModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <FaTimes className="text-xl" />
        </button>

        {/* Success Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <FaCheckCircle className="text-5xl text-green-500" />
          </div>
        </div>

        {/* Success Message */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Application Submitted Successfully!
        </h3>

        <p className="text-gray-600 mb-6">
          Thank you for your interest in joining Deligence Technologies. Our team will review your application and get back to you soon.
        </p>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:scale-105 active:scale-95"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
