import React from 'react';
import { FaFilePdf, FaEdit, FaTimes } from 'react-icons/fa';

// ApplicationMethodSelector component for choosing application method
const ApplicationMethodSelector = ({ isOpen, onClose, onSelectResume, onSelectManual }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <FaTimes className="text-xl" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">How would you like to apply?</h3>
          <p className="text-gray-600">Choose your preferred application method</p>
        </div>

        {/* Application Options */}
        <div className="space-y-4">
          {/* Resume Upload Option */}
          <button
            onClick={onSelectResume}
            className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 text-left group hover:scale-105 active:scale-95"
          >
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <FaFilePdf className="text-2xl text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900 mb-1">Apply Using Resume</h4>
                <p className="text-gray-600 text-sm">Upload your resume PDF and we'll handle the rest</p>
              </div>
            </div>
          </button>

          {/* Manual Application Option */}
          <button
            onClick={onSelectManual}
            className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-300 text-left group hover:scale-105 active:scale-95"
          >
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                <FaEdit className="text-2xl text-indigo-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900 mb-1">Apply Manually</h4>
                <p className="text-gray-600 text-sm">Fill out a detailed application form</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationMethodSelector;
