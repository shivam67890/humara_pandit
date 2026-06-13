// src/pages/DashboardPage.jsx
// Main dashboard with stats and recent consultations — white & brown theme

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, CheckCircle2, Clock, Mic, PlusCircle } from 'lucide-react';
import { consultationService } from '../services/consultationService';
import StatCard from '../components/StatCard';
import ConsultationTable from '../components/ConsultationTable';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingRecent, setLoadingRecent] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [s, all] = await Promise.all([
          consultationService.getStats(),
          consultationService.getAll(),
        ]);
        setStats(s);
        setRecent(all.slice(0, 5)); // Show 5 most recent
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoadingStats(false);
        setLoadingRecent(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { title: 'Total Consultations', value: stats?.total,          icon: Users,        color: 'indigo',  subtitle: 'All time' },
    { title: 'Completed',           value: stats?.completed,      icon: CheckCircle2, color: 'emerald', subtitle: 'Finished sessions' },
    { title: 'Pending',             value: stats?.pending,        icon: Clock,        color: 'amber',   subtitle: 'Awaiting completion' },
    { title: 'Recordings Uploaded', value: stats?.withRecordings, icon: Mic,          color: 'violet',  subtitle: 'Audio files stored' },
  ];

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brown-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            Dashboard
          </h1>
          <p className="text-brown-500 text-sm mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <Link to="/consultations/new" className="btn-primary">
          <PlusCircle size={16} />
          <span className="hidden sm:inline">Add Consultation</span>
        </Link>
      </div>

      {/* Stats grid */}
      {loadingStats ? (
        <div className="py-10"><Spinner size="lg" /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {statCards.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </div>
      )}

      {/* Recent consultations */}
      <div className="card">
        <div className="px-6 py-4 border-b border-brown-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-brown-900" style={{ fontFamily: "'Playfair Display', serif" }}>
              Recent Consultations
            </h3>
            <p className="text-xs text-brown-400 mt-0.5">Last 5 records</p>
          </div>
          <Link to="/consultations" className="text-sm font-semibold text-brown-600 hover:text-brown-800 transition-colors">
            View all →
          </Link>
        </div>
        <ConsultationTable
          consultations={recent}
          loading={loadingRecent}
          onDelete={() => {}} // Dashboard table is read-only; full management on /consultations
        />
      </div>
    </div>
  );
};

export default DashboardPage;
