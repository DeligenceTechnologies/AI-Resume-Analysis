import React from 'react';
import CareerCard from './CareerCard';

// JobsGrid component for displaying all job cards in a responsive grid
const JobsGrid = ({ jobs, onJobClick }) => {
  return (
    <section id="jobs" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Open Positions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover your next career opportunity and join our team of innovators
          </p>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <CareerCard key={job.id} job={job} onClick={onJobClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobsGrid;
