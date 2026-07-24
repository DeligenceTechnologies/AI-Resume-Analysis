import React from 'react';
import { FaMapMarkerAlt, FaBriefcase, FaClock, FaBuilding } from 'react-icons/fa';

// CareerCard component for displaying individual job listings
const CareerCard = ({ job, onClick }) => {
  return (
    <div
      onClick={() => onClick(job)}
      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl cursor-pointer border border-gray-100 h-full flex flex-col transition-all duration-300 hover:-translate-y-2"
    >
      {/* Job Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-3">{job.title}</h3>
      
      {/* Job Details */}
      <div className="space-y-2 mb-4 flex-grow">
        <div className="flex items-center text-gray-600">
          <FaBuilding className="mr-2 text-blue-500" />
          <span className="text-sm">{job.department}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <FaMapMarkerAlt className="mr-2 text-blue-500" />
          <span className="text-sm">{job.location}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <FaBriefcase className="mr-2 text-blue-500" />
          <span className="text-sm">{job.employmentType}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <FaClock className="mr-2 text-blue-500" />
          <span className="text-sm">{job.experience}</span>
        </div>
      </div>

      {/* Short Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {job.description}
      </p>

      {/* Apply Button */}
      <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:scale-105 active:scale-95">
        Apply Now
      </button>
    </div>
  );
};

export default CareerCard;
