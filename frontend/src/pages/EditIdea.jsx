import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import IdeaForm from '../components/IdeaForm';
import { ideaService } from '../services/ideaService';

const EditIdea = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchIdea = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await ideaService.getIdeaById(id);
        setInitialData(data);
      } catch (err) {
        setError(err.message || 'Failed to load idea details for editing');
      } finally {
        setLoading(false);
      }
    };

    fetchIdea();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setError('');
      await ideaService.updateIdea(id, formData);
      navigate(`/ideas/${id}`);
    } catch (err) {
      setError(err.message || 'Failed to update idea');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-sm font-medium text-slate-500">Loading proposal data for editing...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-2xl mx-auto mb-6">
        <Link
          to={`/ideas/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Cancel & Return to Details
        </Link>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Edit Innovation Proposal
        </h1>
        <p className="text-slate-500 mt-2 text-sm sm:text-base max-w-lg mx-auto">
          Update proposal parameters, technical details, and impact projections.
        </p>
      </div>

      {error && (
        <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">
          {error}
        </div>
      )}

      {initialData && (
        <IdeaForm
          initialData={initialData}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitButtonText="Update Proposal"
        />
      )}
    </div>
  );
};

export default EditIdea;
