import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ideaService } from '../services/ideaService';
import StatusBadge from './StatusBadge';
import VoteButton from './VoteButton';
import BookmarkButton from './BookmarkButton';

const STATUS_OPTIONS = ['Submitted', 'Under Review', 'Approved', 'Prototype', 'Implemented'];

const IdeaCard = ({ idea, onDelete, onStatusChange }) => {
  const { user, role } = useAuth();
  const [currentStatus, setCurrentStatus] = useState(idea.status || 'Submitted');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const {
    _id,
    title,
    problemStatement,
    domain,
    technologies = [],
    expectedImpact,
    voteCount = 0,
    submittedBy
  } = idea;

  const currentUserId = user?._id?.toString() || user?.id?.toString() || '';
  const authorId = typeof submittedBy === 'object' && submittedBy !== null
    ? (submittedBy._id?.toString() || '')
    : (submittedBy?.toString() || '');

  const isOwner = Boolean(currentUserId && authorId && currentUserId === authorId);
  const isAdmin = role === 'admin';
  const canEdit = isOwner || isAdmin;
  const canDelete = isOwner || isAdmin;

  const handleAdminStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      setUpdatingStatus(true);
      await ideaService.updateIdea(_id, { status: newStatus });
      setCurrentStatus(newStatus);
      if (onStatusChange) {
        onStatusChange(_id, newStatus);
      }
    } catch (err) {
      alert(err.message || 'Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between p-5">
      <div>
        {/* Header: badges + bookmark */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              {domain}
            </span>
            <StatusBadge status={currentStatus} />
          </div>
          {!isAdmin && <BookmarkButton ideaId={_id} />}
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">{title}</h3>

        {/* Problem statement */}
        <p className="text-sm text-slate-500 mb-3 line-clamp-2">
          {problemStatement}
        </p>

        {/* Technologies */}
        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {technologies.map((tech, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Expected Impact */}
        <p className="text-xs text-slate-500 mb-4">
          <span className="font-semibold text-slate-600">Impact:</span> {expectedImpact}
        </p>
      </div>

      <div>
        {/* Admin status control OR vote button */}
        {isAdmin ? (
          <div className="bg-slate-50 rounded-lg border border-slate-200 p-3 mb-3">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              Status Lifecycle
            </label>
            <select
              value={currentStatus}
              onChange={handleAdminStatusChange}
              disabled={updatingStatus}
              className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        ) : (
          <div className="mb-3">
            <VoteButton ideaId={_id} initialVoteCount={voteCount} />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
          <Link
            to={`/ideas/${_id}`}
            className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors no-underline"
          >
            View
          </Link>
          {canEdit && (
            <Link
              to={`/edit/${_id}`}
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors no-underline"
            >
              Edit
            </Link>
          )}
          {canDelete && onDelete && (
            <button
              onClick={() => onDelete(_id)}
              className="px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-auto"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;
