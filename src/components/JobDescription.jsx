import React from 'react';
import { FaMapMarkerAlt, FaBriefcase, FaClock, FaBuilding, FaGraduationCap, FaHeart } from 'react-icons/fa';

// JobDescription component for displaying detailed job information
const JobDescription = ({ job }) => {
  if (!job) return null;

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
      {/* Job Title */}
      <h2 className="text-3xl font-bold text-gray-900 mb-6">{job.title}</h2>

      {/* Quick Info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="flex items-center space-x-2 text-gray-600">
          <FaBuilding className="text-blue-500" />
          <span className="text-sm">{job.department}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <FaMapMarkerAlt className="text-blue-500" />
          <span className="text-sm">{job.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <FaBriefcase className="text-blue-500" />
          <span className="text-sm">{job.employmentType}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <FaClock className="text-blue-500" />
          <span className="text-sm">{job.experience}</span>
        </div>
      </div>

      {/* About the Role */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">About the Role</h3>
        <p className="text-gray-600 leading-relaxed">{job.description}</p>
      </div>

      {/* Responsibilities */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Responsibilities</h3>
        <ul className="space-y-2">
          {job.responsibilities.map((resp, index) => (
            <li key={index} className="text-gray-600 flex items-start">
              <span className="text-blue-500 mr-2 mt-1">•</span>
              <span>{resp}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Required Skills */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Required Skills</h3>
        <ul className="space-y-2">
          {job.requirements.map((req, index) => (
            <li key={index} className="text-gray-600 flex items-start">
              <span className="text-blue-500 mr-2 mt-1">•</span>
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Preferred Skills */}
      {job.preferredSkills && job.preferredSkills.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Preferred Skills</h3>
          <ul className="space-y-2">
            {job.preferredSkills.map((skill, index) => (
              <li key={index} className="text-gray-600 flex items-start">
                <span className="text-blue-500 mr-2 mt-1">•</span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Qualifications */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Qualifications</h3>
        <div className="flex items-center text-gray-600">
          <FaGraduationCap className="text-blue-500 mr-2" />
          <span>{job.education}</span>
        </div>
      </div>

      {/* Benefits */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {job.benefits.map((benefit, index) => (
            <div key={index} className="flex items-center text-gray-600">
              <FaHeart className="text-blue-500 mr-2" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Company Culture */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Company Culture</h3>
        <p className="text-gray-600 leading-relaxed">
          At Deligence Technologies, we foster a culture of innovation, collaboration, and continuous learning. 
          We believe in empowering our team members to take ownership of their work and contribute to meaningful 
          projects that make a difference. Our inclusive environment encourages diverse perspectives and values 
          work-life balance.
        </p>
      </div>
    </div>
  );
};

export default JobDescription;
