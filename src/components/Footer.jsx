import React from 'react';
import { FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { config } from '../config';

// Footer component with company information and links
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {/* Logo */}
              <svg
                width="40"
                height="40"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="24" cy="24" r="20" stroke="#60a5fa" strokeWidth="3" fill="none" />
                <circle cx="24" cy="24" r="14" stroke="#60a5fa" strokeWidth="3" fill="none" />
                <circle cx="24" cy="24" r="8" stroke="#60a5fa" strokeWidth="3" fill="none" />
                <circle cx="24" cy="24" r="3" fill="#60a5fa" />
              </svg>
              <div>
                <h3 className="text-xl font-bold">Deligence Technologies</h3>
                <p className="text-sm text-gray-400">{config.app.tagline}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building innovative digital solutions with a team passionate about technology, 
              AI, automation, cloud, and software engineering.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#jobs" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Services
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-400">
                <FaEnvelope className="text-blue-400" />
                <a
                  href={`mailto:${config.contact.email}`}
                  className="hover:text-white transition-colors duration-200"
                >
                  {config.contact.email}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <FaPhone className="text-blue-400" />
                <a
                  href={`tel:${config.contact.phone}`}
                  className="hover:text-white transition-colors duration-200"
                >
                  {config.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaLinkedin className="text-blue-400 text-xl" />
                <a
                  href={config.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Deligence Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
