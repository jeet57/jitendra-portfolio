import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-200 dark:bg-gray-700 mt-8">
      <div className="container mx-auto px-4 py-4 text-center text-gray-600 dark:text-gray-300">
      © {new Date().getFullYear()} Jitendra Mishra. Built with React and Tailwind CSS.
      </div>
      <div className="mt-2 text-sm">
</div>

    </footer>
  );
};

export default Footer;
