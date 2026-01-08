// import React from 'react';
 import { Link } from 'react-router-dom';
//  import ThemeToggle from './ThemeToggle';
 import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "../config/navigation";

export default function Navbar() {
  return (
    <nav className="border-b px-6 py-4 flex items-center gap-6 bg-white dark:bg-gray-900">
  {NAV_ITEMS.map(item => (
    <NavLink
      key={item.path}
      to={item.path}
      className={({ isActive }) =>
        `text-sm font-medium ${
          isActive
            ? "text-blue-600 dark:text-blue-400"
            : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white"
        }`
      }
    >
      {item.label}
    </NavLink>
  ))}

  {/* <div className="ml-auto">
    <ThemeToggle />
  </div> */}
</nav>

  );
}




