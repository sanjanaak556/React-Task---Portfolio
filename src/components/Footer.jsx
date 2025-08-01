import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <h3 className="text-lg font-bold mb-4 md:mb-0">
          Sanjana Mahesh
        </h3>
        <p className="text-sm text-gray-400 mb-2 md:mb-0">
          &copy;All rights reserved.
        </p>
        <div className="flex space-x-4">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition duration-200"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition duration-200"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
