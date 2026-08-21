import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import IdeaForm from '../components/IdeaForm';
import { ideaService } from '../services/ideaService';

const SubmitIdea = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setError('');
      await ideaService.createIdea(formData);
      navigate('/ideas');
    } catch (err) {
      setError(err.message || 'Failed to submit idea proposal');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Submit Innovation Proposal
        </h1>
        <p className="text-slate-500 mt-2 text-sm sm:text-base max-w-lg mx-auto">
          Share your campus technology or social innovation solution with the student community and faculty.
        </p>
      </div>

      {error && (
        <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">
          {error}
        </div>
      )}

      <IdeaForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitButtonText="Submit Idea Proposal"
      />
    </div>
  );
};

export default SubmitIdea;
