// src/components/StatCard.jsx
// Dashboard statistic card — white & brown theme

import { TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, subtitle }) => {
  const colorMap = {
    indigo: {
      icon: 'bg-brown-100 text-brown-700',
      accent: 'text-brown-600',
    },
    emerald: {
      icon: 'bg-emerald-100 text-emerald-700',
      accent: 'text-emerald-600',
    },
    amber: {
      icon: 'bg-amber-100 text-amber-700',
      accent: 'text-amber-600',
    },
    violet: {
      icon: 'bg-brown-50 text-brown-500',
      accent: 'text-brown-500',
    },
  };

  const theme = colorMap[color] || colorMap.indigo;

  return (
    <div className="card p-6 hover:shadow-md hover:border-brown-200 transition-all duration-200 animate-fade-in group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-brown-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-brown-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            {value ?? '—'}
          </p>
          {subtitle && <p className="mt-1 text-xs text-brown-400">{subtitle}</p>}
        </div>
        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${theme.icon} transition-transform duration-200 group-hover:scale-110`}>
          {Icon && <Icon className="h-6 w-6" />}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
