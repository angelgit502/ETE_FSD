import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ideaService } from '../services/ideaService';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import StatusTimeline from '../components/StatusTimeline';
import VoteButton from '../components/VoteButton';
import BookmarkButton from '../components/BookmarkButton';

const STATUS_OPTIONS = ['Submitted', 'Under Review', 'Approved', 'Prototype', 'Implemented'];

const IdeaDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, role } = useAuth();

  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    const fetchIdea = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await ideaService.getIdeaById(id);
        setIdea(data);
      } catch (err) {
        setError(err.message || 'Failed to load idea details');
      } finally {
        setLoading(false);
      }
    };

    fetchIdea();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this idea proposal?')) {
      return;
    }

    try {
      await ideaService.deleteIdea(id);
      navigate('/ideas');
    } catch (err) {
      setError(err.message || 'Failed to delete idea');
    }
  };

  const handleAdminStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      setUpdatingStatus(true);
      const updated = await ideaService.updateIdea(id, { status: newStatus });
      setIdea(updated);
    } catch (err) {
      alert(err.message || 'Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-sm font-medium text-slate-500">Loading proposal details...</p>
      </div>
    );
  }

  if (error || !idea) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-4 text-sm">
          {error || 'Idea not found'}
        </div>
        <Link
          to="/ideas"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          &larr; Back to Ideas Feed
        </Link>
      </div>
    );
  }

  // Ownership & authorization checks
  const currentUserId = user?._id?.toString() || user?.id?.toString() || '';
  const submittedBy = idea.submittedBy;
  const authorId = typeof submittedBy === 'object' && submittedBy !== null
    ? (submittedBy._id?.toString() || '')
    : (submittedBy?.toString() || '');

  const isOwner = Boolean(currentUserId && authorId && currentUserId === authorId);
  const isAdmin = role === 'admin';
  const canEdit = isOwner || isAdmin;
  const canDelete = isOwner || isAdmin;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <Link
        to="/ideas"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Ideas Feed
      </Link>

      {/* Main card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10">
        {/* Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold rounded-full">
              {idea.domain}
            </span>
            <StatusBadge status={idea.status} />
          </div>

          <div className="flex items-center gap-2">
            {!isAdmin && <BookmarkButton ideaId={idea._id} />}
            <span className="text-xs text-slate-400 font-medium">
              Submitted by {idea.submittedBy?.name || 'Campus Student'}
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight my-6">
          {idea.title}
        </h1>

        {/* Visual Lifecycle Timeline */}
        <StatusTimeline currentStatus={idea.status} />

        {/* Problem Statement */}
        <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Problem Statement
          </h2>
          <p className="text-slate-800 text-base leading-relaxed font-medium">
            {idea.problemStatement}
          </p>
        </div>

        {/* Full Proposal Description */}
        <div className="mb-8">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
            Detailed Solution & Workflow
          </h2>
          <p className="text-slate-700 text-base leading-relaxed whitespace-pre-line">
            {idea.description}
          </p>
        </div>

        {/* Technologies */}
        {idea.technologies && idea.technologies.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
              Technologies & Tools
            </h2>
            <div className="flex flex-wrap gap-2">
              {idea.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Expected Impact */}
        <div className="mb-8">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Expected Community Impact
          </h2>
          <p className="text-slate-700 text-sm leading-relaxed">
            {idea.expectedImpact}
          </p>
        </div>

        {/* Admin Lifecycle Status Control (if Admin) */}
        {isAdmin && (
          <div className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Admin Status Lifecycle Control
            </label>
            <div className="max-w-xs">
              <select
                value={idea.status || 'Submitted'}
                onChange={handleAdminStatusChange}
                disabled={updatingStatus}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100">
          <div>
            {!isAdmin && (
              <VoteButton ideaId={idea._id} initialVoteCount={idea.voteCount || 0} />
            )}
            {isAdmin && (
              <span className="text-sm font-semibold text-slate-700">
                👍 {idea.voteCount || 0} Community Upvotes
              </span>
            )}
          </div>

          {(canEdit || canDelete) && (
            <div className="flex items-center gap-2">
              {canEdit && (
                <Link
                  to={`/edit/${idea._id}`}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Edit Proposal
                </Link>
              )}
              {canDelete && (
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                >
                  Delete Proposal
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdeaDetails;
