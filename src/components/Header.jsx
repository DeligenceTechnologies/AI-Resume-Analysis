import React from 'react';
import { config } from '../config';

// Header component with logo and company branding
const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Company Name */}
          <div className="flex items-center space-x-4">
            {/* Logo - Stylized concentric arcs */}
            <div className="flex-shrink-0">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="24" cy="24" r="20" stroke="#2563eb" strokeWidth="3" fill="none" />
                <circle cx="24" cy="24" r="14" stroke="#2563eb" strokeWidth="3" fill="none" />
                <circle cx="24" cy="24" r="8" stroke="#2563eb" strokeWidth="3" fill="none" />
                <circle cx="24" cy="24" r="3" fill="#2563eb" />
              </svg>
            </div>
            
            {/* Company Name and Tagline */}
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-blue-600 tracking-tight">
                DELIGENCE TECHNOLOGIES
              </h1>
              <p className="text-xs text-blue-500 font-medium tracking-wide">
                {config.app.tagline}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              <li>
                <a
                  href="#jobs"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Careers
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
