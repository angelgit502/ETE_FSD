import React from 'react';

const STATUS_STYLES = {
  'Submitted': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Under Review': 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  'Approved': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Prototype': 'bg-orange-50 text-orange-700 border border-orange-200',
  'Implemented': 'bg-blue-50 text-blue-700 border border-blue-200',
};

const StatusBadge = ({ status = 'Submitted' }) => {
  const classes = STATUS_STYLES[status] || 'bg-slate-100 text-slate-600 border border-slate-200';

  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${classes}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
