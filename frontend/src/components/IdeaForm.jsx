import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const IdeaForm = ({ initialData = {}, onSubmit, isSubmitting = false, submitButtonText = 'Submit Idea' }) => {
  const ALLOWED_DOMAINS = [
    'Technology',
    'Healthcare',
    'Education',
    'Environment',
    'Social Innovation'
  ];

  const [formData, setFormData] = useState({
    title: '',
    problemStatement: '',
    domain: 'Technology',
    description: '',
    technologies: '',
    expectedImpact: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        title: initialData.title || '',
        problemStatement: initialData.problemStatement || '',
        domain: initialData.domain || 'Technology',
        description: initialData.description || '',
        technologies: Array.isArray(initialData.technologies)
          ? initialData.technologies.join(', ')
          : initialData.technologies || '',
        expectedImpact: initialData.expectedImpact || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title || !formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.problemStatement || !formData.problemStatement.trim()) {
      newErrors.problemStatement = 'Problem statement is required';
    }

    if (!formData.domain || !ALLOWED_DOMAINS.includes(formData.domain)) {
      newErrors.domain = 'Please select a valid domain';
    }

    if (!formData.description || formData.description.trim().length < 20) {
      newErrors.description = 'Description must be at least 20 characters long';
    }

    const techArray = formData.technologies
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    if (techArray.length === 0) {
      newErrors.technologies = 'At least one technology is required';
    }

    if (!formData.expectedImpact || !formData.expectedImpact.trim()) {
      newErrors.expectedImpact = 'Expected impact is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const payload = {
      ...formData,
      title: formData.title.trim(),
      problemStatement: formData.problemStatement.trim(),
      description: formData.description.trim(),
      expectedImpact: formData.expectedImpact.trim(),
      technologies: formData.technologies
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0)
    };

    onSubmit(payload);
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 border rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      errors[field] ? 'border-red-300 bg-red-50' : 'border-slate-300 bg-white'
    }`;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
        {/* Title - full width */}
        <div className="sm:col-span-2">
          <label htmlFor="title" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Idea Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={inputClass('title')}
            placeholder="e.g. AI-Powered Smart Library System"
          />
          {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
        </div>

        {/* Domain */}
        <div>
          <label htmlFor="domain" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Domain <span className="text-red-500">*</span>
          </label>
          <select
            id="domain"
            name="domain"
            value={formData.domain}
            onChange={handleChange}
            className={inputClass('domain')}
          >
            {ALLOWED_DOMAINS.map((dom) => (
              <option key={dom} value={dom}>{dom}</option>
            ))}
          </select>
          {errors.domain && <p className="text-xs text-red-500 mt-1">{errors.domain}</p>}
        </div>

        {/* Technologies */}
        <div>
          <label htmlFor="technologies" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Technologies <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="technologies"
            name="technologies"
            value={formData.technologies}
            onChange={handleChange}
            className={inputClass('technologies')}
            placeholder="React, Node.js, MongoDB"
          />
          {errors.technologies && <p className="text-xs text-red-500 mt-1">{errors.technologies}</p>}
        </div>

        {/* Problem Statement - full width */}
        <div className="sm:col-span-2">
          <label htmlFor="problemStatement" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Problem Statement <span className="text-red-500">*</span>
          </label>
          <textarea
            id="problemStatement"
            name="problemStatement"
            rows="3"
            value={formData.problemStatement}
            onChange={handleChange}
            className={inputClass('problemStatement')}
            placeholder="Briefly state the problem your innovation addresses..."
          />
          {errors.problemStatement && <p className="text-xs text-red-500 mt-1">{errors.problemStatement}</p>}
        </div>

        {/* Description - full width */}
        <div className="sm:col-span-2">
          <label htmlFor="description" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Detailed Description <span className="text-red-500">*</span>
            <span className="text-xs font-normal text-slate-400 ml-1">(min 20 characters)</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows="5"
            value={formData.description}
            onChange={handleChange}
            className={inputClass('description')}
            placeholder="Detailed explanation of your proposed solution, workflow, and technical architecture..."
          />
          {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
        </div>

        {/* Expected Impact - full width */}
        <div className="sm:col-span-2">
          <label htmlFor="expectedImpact" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Expected Impact <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="expectedImpact"
            name="expectedImpact"
            value={formData.expectedImpact}
            onChange={handleChange}
            className={inputClass('expectedImpact')}
            placeholder="e.g. Saves 15 hours per week for campus librarians and students"
          />
          {errors.expectedImpact && <p className="text-xs text-red-500 mt-1">{errors.expectedImpact}</p>}
        </div>

        {/* Submit Button - full width */}
        <div className="sm:col-span-2 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Saving...' : submitButtonText}
          </button>
        </div>
      </div>
    </form>
  );
};

export default IdeaForm;
