import react from 'react';
import { motion } from 'framer-motion';

// ApplyPanel component for the sticky application card
const ApplyPanel = ({ job, onApplyClick, onBackClick }) => {
  if (!job) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-24"
    >
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        {/* Job Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
        <p className="text-gray-600 mb-6">{job.department}</p>

        {/* Apply Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onApplyClick}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg text-lg"
        >
          Apply Now
        </motion.button>

        {/* Back Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBackClick}
          className="w-full mt-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300"
        >
          ← Back to Jobs
        </motion.button>

        {/* Job Summary */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-3">Quick Summary</h4>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Location:</span>
              <span className="font-medium">{job.location}</span>
            </div>
            <div className="flex justify-between">
              <span>Type:</span>
              <span className="font-medium">{job.employmentType}</span>
            </div>
            <div className="flex justify-between">
              <span>Experience:</span>
              <span className="font-medium">{job.experience}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ApplyPanel;
