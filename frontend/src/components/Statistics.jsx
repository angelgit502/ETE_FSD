import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/dashboardService';

const Statistics = () => {
  const { role } = useAuth();
  const isAdmin = role === 'admin';

  const [stats, setStats] = useState({
    totalIdeas: 0,
    totalVotes: 0,
    submitted: 0,
    underReview: 0,
    approved: 0,
    prototype: 0,
    implemented: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await dashboardService.getStatistics();
        setStats(data);
      } catch (err) {
        console.error('Failed to load dashboard statistics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return null;
  }

  const publicCards = [
    { label: 'Total Proposals', value: stats.totalIdeas || 0, color: 'border-l-slate-400' },
    { label: 'Approved', value: stats.approved || 0, color: 'border-l-emerald-500' },
    { label: 'Implemented', value: stats.implemented || 0, color: 'border-l-blue-500' },
    { label: 'Total Upvotes', value: stats.totalVotes || 0, color: 'border-l-violet-500' },
  ];

  const adminCards = [
    { label: 'Submitted', value: stats.submitted || 0, color: 'border-l-amber-500' },
    { label: 'Under Review', value: stats.underReview || 0, color: 'border-l-indigo-500' },
    { label: 'Prototype', value: stats.prototype || 0, color: 'border-l-orange-500' },
  ];

  const allCards = isAdmin ? [...publicCards, ...adminCards] : publicCards;

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
        {isAdmin ? 'Admin Dashboard Metrics' : 'Platform Metrics'}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {allCards.map((card) => (
          <div
            key={card.label}
            className={`bg-white rounded-lg border border-slate-200 border-l-4 ${card.color} p-3 shadow-sm`}
          >
            <p className="text-2xl font-bold text-slate-900">{card.value}</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Statistics;
