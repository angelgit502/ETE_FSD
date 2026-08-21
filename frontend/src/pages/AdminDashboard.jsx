import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { ideaService } from '../services/ideaService';
import StatusBadge from '../components/StatusBadge';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const STATUS_OPTIONS = ['Submitted', 'Under Review', 'Approved', 'Prototype', 'Implemented'];

const AdminDashboard = () => {
  const { role } = useAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    if (role !== 'admin') {
      navigate('/ideas');
      return;
    }

    const fetchAdminData = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await dashboardService.getAdminDashboardData();
        setDashboardData(data);
      } catch (err) {
        setError(err.message || 'Failed to load admin dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [role, navigate]);

  const handleStatusChange = async (ideaId, newStatus) => {
    try {
      setUpdatingId(ideaId);
      await ideaService.updateIdea(ideaId, { status: newStatus });
      // Refresh admin data
      const updated = await dashboardService.getAdminDashboardData();
      setDashboardData(updated);
    } catch (err) {
      alert(err.message || 'Failed to update proposal status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (ideaId) => {
    if (!window.confirm('Are you sure you want to delete this proposal as an administrator?')) {
      return;
    }
    try {
      await ideaService.deleteIdea(ideaId);
      const updated = await dashboardService.getAdminDashboardData();
      setDashboardData(updated);
    } catch (err) {
      alert(err.message || 'Failed to delete proposal');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-sm font-medium text-slate-500">Loading Administrator Command Center...</p>
      </div>
    );
  }

  if (error || !dashboardData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
          {error || 'Unable to load dashboard data'}
        </div>
      </div>
    );
  }

  const { statistics, statusDistribution, domainDistribution, topVoted, recentSubmissions } = dashboardData;

  // Prepare horizontal bar chart data for top voted ideas
  const topVotedChartData = (topVoted || []).map((idea) => ({
    name: idea.title.length > 20 ? `${idea.title.substring(0, 18)}...` : idea.title,
    votes: idea.voteCount || 0
  }));

  const statCards = [
    { label: 'Total Proposals', value: statistics.totalIdeas, color: 'border-l-slate-800' },
    { label: 'Submitted', value: statistics.submitted, color: 'border-l-amber-500' },
    { label: 'Under Review', value: statistics.underReview, color: 'border-l-indigo-500' },
    { label: 'Approved', value: statistics.approved, color: 'border-l-emerald-500' },
    { label: 'Prototype', value: statistics.prototype, color: 'border-l-orange-500' },
    { label: 'Implemented', value: statistics.implemented, color: 'border-l-blue-600' },
    { label: 'Total Upvotes', value: statistics.totalVotes, color: 'border-l-violet-600' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-bold rounded-full uppercase tracking-wider">
              Administration Control
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Innovation Management Dashboard
          </h1>
          <p className="text-slate-500 text-sm">
            Campus-wide proposal metrics, domain distributions, and lifecycle management.
          </p>
        </div>

        <Link
          to="/ideas"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-xl transition-colors"
        >
          View Public Feed &rarr;
        </Link>
      </div>

      {/* KPI Statistic Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 mb-8">
        {statCards.map((card) => (
          <div
            key={card.label}
            className={`bg-white rounded-xl border border-slate-200 border-l-4 ${card.color} p-4 shadow-sm`}
          >
            <p className="text-2xl font-extrabold text-slate-900">{card.value || 0}</p>
            <p className="text-xs font-semibold text-slate-500 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Data Visualization Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Chart A: Ideas by Status (Pie / Doughnut Chart) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h2 className="text-base font-bold text-slate-900 mb-1">Proposals by Status</h2>
          <p className="text-xs text-slate-500 mb-4">Lifecycle status breakdown across all submissions</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value} ideas`, name]}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart B: Ideas by Domain (Bar Chart) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h2 className="text-base font-bold text-slate-900 mb-1">Submissions by Domain</h2>
          <p className="text-xs text-slate-500 mb-4">Volume of proposals per academic domain</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="domain"
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  angle={-20}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(value) => [`${value} ideas`, 'Total']}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart C: Top Voted Ideas (Horizontal Bar Chart) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h2 className="text-base font-bold text-slate-900 mb-1">Top Voted Proposals</h2>
          <p className="text-xs text-slate-500 mb-4">Highest student community traction</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topVotedChartData}
                layout="vertical"
                margin={{ top: 10, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip
                  formatter={(value) => [`${value} votes`, 'Upvotes']}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Bar dataKey="votes" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Trending / Popular Proposals Section */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-4">🏆 Trending & Top Voted Proposals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topVoted.slice(0, 3).map((idea, index) => (
            <div
              key={idea._id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-bl-lg">
                Rank #{index + 1}
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 mb-2">
                {idea.domain}
              </span>
              <h3 className="font-bold text-slate-900 text-base mb-1 line-clamp-1">{idea.title}</h3>
              <p className="text-xs text-slate-500 mb-3">By {idea.submittedBy?.name || 'Student'}</p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-sm font-bold text-blue-600">👍 {idea.voteCount || 0} Votes</span>
                <Link
                  to={`/ideas/${idea._id}`}
                  className="text-xs font-semibold text-slate-700 hover:text-blue-600"
                >
                  Inspect &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Submissions Moderation Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Proposal Submissions</h2>
            <p className="text-xs text-slate-500 mt-0.5">Manage lifecycle status and moderate submitted projects</p>
          </div>
          <span className="text-xs font-medium text-slate-500">Sorted newest first</span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Proposal & Submitter
                </th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Domain
                </th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Status Lifecycle Control
                </th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Votes
                </th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3.5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {recentSubmissions.map((idea) => {
                const dateStr = idea.createdAt
                  ? new Date(idea.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })
                  : 'Recent';

                return (
                  <tr key={idea._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-6 py-4">
                      <Link
                        to={`/ideas/${idea._id}`}
                        className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors"
                      >
                        {idea.title}
                      </Link>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Submitter: <span className="font-semibold text-slate-700">{idea.submittedBy?.name || 'Student'}</span> ({idea.submittedBy?.email || 'N/A'})
                      </p>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        {idea.domain}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <select
                          value={idea.status || 'Submitted'}
                          onChange={(e) => handleStatusChange(idea._id, e.target.value)}
                          disabled={updatingId === idea._id}
                          className="px-2.5 py-1 text-xs font-semibold border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700">
                        👍 {idea.voteCount || 0}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500">
                      {dateStr}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-medium space-x-2">
                      <Link
                        to={`/ideas/${idea._id}`}
                        className="px-2.5 py-1 font-semibold text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                      >
                        View
                      </Link>
                      <Link
                        to={`/edit/${idea._id}`}
                        className="px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(idea._id)}
                        className="px-2.5 py-1 font-semibold text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
