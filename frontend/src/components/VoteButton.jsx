import React, { useState } from 'react';
import { ideaService } from '../services/ideaService';

const VoteButton = ({ ideaId, initialVoteCount = 0, onVoteSuccess }) => {
  const [voteCount, setVoteCount] = useState(initialVoteCount);
  const [hasVoted, setHasVoted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleVote = async () => {
    if (hasVoted) return;

    try {
      setLoading(true);
      setErrorMsg('');
      const response = await ideaService.voteIdea(ideaId);
      const updatedCount = response.voteCount !== undefined ? response.voteCount : voteCount + 1;

      setVoteCount(updatedCount);
      setHasVoted(true);

      if (onVoteSuccess) {
        onVoteSuccess(updatedCount);
      }
    } catch (err) {
      if (err.message && err.message.toLowerCase().includes('already voted')) {
        setHasVoted(true);
        setErrorMsg('Already voted');
      } else {
        setErrorMsg(err.message || 'Voting failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inline-flex flex-col items-start">
      <button
        onClick={handleVote}
        disabled={hasVoted || loading}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
          hasVoted
            ? 'bg-blue-50 text-blue-600 cursor-default'
            : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer'
        } disabled:opacity-70`}
      >
        <svg className="w-4 h-4" fill={hasVoted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
        </svg>
        {loading ? 'Voting...' : hasVoted ? 'Voted' : 'Upvote'}
        <span className="font-semibold">{voteCount}</span>
      </button>
      {errorMsg && <span className="text-xs text-red-500 mt-1">{errorMsg}</span>}
    </div>
  );
};

export default VoteButton;
