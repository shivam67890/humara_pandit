// src/components/Navbar.jsx
// Top navigation bar — white & brown theme

import { Menu, Bell } from 'lucide-react';

const Navbar = ({ onMenuClick, title }) => {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-brown-100 shadow-sm px-4 sm:px-6 py-4 flex items-center justify-between">
      {/* Mobile menu toggle */}
      <div className="flex items-center gap-4">
        <button
          id="mobile-menu-btn"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-brown-400 hover:bg-cream-100 hover:text-brown-700 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-brown-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
          <p className="text-xs text-brown-400 hidden sm:block font-body">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-lg text-brown-400 hover:bg-cream-100 hover:text-brown-600 transition-colors">
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
