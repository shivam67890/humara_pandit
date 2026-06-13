// src/layouts/MainLayout.jsx
// Main authenticated app layout with sidebar + navbar — white & brown theme

import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

// Map route paths to readable page titles
const pageTitles = {
  '/dashboard': 'Dashboard',
  '/consultations': 'Consultations',
  '/consultations/new': 'Add Consultation',
};

const getTitle = (pathname) => {
  if (pathname.endsWith('/edit')) return 'Edit Consultation';
  if (pathname.match(/^\/consultations\/[^/]+$/) && !pathname.endsWith('/new')) return 'Consultation Details';
  return pageTitles[pathname] || 'Humara Pandit CRM';
};

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="h-screen flex overflow-hidden bg-cream-100">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
          title={getTitle(location.pathname)}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
