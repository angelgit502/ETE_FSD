import React from 'react';

const STAGES = [
  { key: 'Submitted', label: 'Submitted', description: 'Idea proposal filed' },
  { key: 'Under Review', label: 'Under Review', description: 'Faculty review & vetting' },
  { key: 'Approved', label: 'Approved', description: 'Validated for development' },
  { key: 'Prototype', label: 'Prototype', description: 'Design & lab building' },
  { key: 'Implemented', label: 'Implemented', description: 'Deployed campus solution' }
];

const StatusTimeline = ({ currentStatus = 'Submitted' }) => {
  const currentIndex = STAGES.findIndex(
    (s) => s.key.toLowerCase() === (currentStatus || 'Submitted').toLowerCase()
  );
  const activeIdx = currentIndex >= 0 ? currentIndex : 0;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-6">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
        Innovation Lifecycle Progress
      </h3>

      {/* Horizontal Steps (Desktop) / Vertical Steps (Mobile) */}
      <div className="relative">
        <div className="hidden sm:flex items-center justify-between relative">
          {/* Background Connector Bar */}
          <div className="absolute top-4 left-6 right-6 h-1 bg-slate-200 -z-0" />
          {/* Active Connector Progress Bar */}
          <div
            className="absolute top-4 left-6 h-1 bg-blue-600 transition-all duration-500 -z-0"
            style={{
              width: `${(activeIdx / (STAGES.length - 1)) * 100}%`
            }}
          />

          {STAGES.map((stage, idx) => {
            const isCompleted = idx < activeIdx;
            const isCurrent = idx === activeIdx;
            const isUpcoming = idx > activeIdx;

            return (
              <div key={stage.key} className="flex flex-col items-center relative z-10 text-center max-w-[100px]">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                    isCompleted
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : isCurrent
                      ? 'bg-blue-600 text-white ring-4 ring-blue-100 shadow-md scale-110'
                      : 'bg-white border-2 border-slate-300 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : isCurrent ? (
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>

                <p
                  className={`text-xs mt-2 font-semibold ${
                    isCurrent
                      ? 'text-blue-600 font-bold'
                      : isCompleted
                      ? 'text-slate-800'
                      : 'text-slate-400'
                  }`}
                >
                  {stage.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Vertical Steps (Mobile) */}
        <div className="sm:hidden space-y-4">
          {STAGES.map((stage, idx) => {
            const isCompleted = idx < activeIdx;
            const isCurrent = idx === activeIdx;
            const isUpcoming = idx > activeIdx;

            return (
              <div key={stage.key} className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs ${
                    isCompleted
                      ? 'bg-emerald-500 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white ring-2 ring-blue-200'
                      : 'bg-white border-2 border-slate-300 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : isCurrent ? (
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isCurrent
                        ? 'text-blue-600 font-bold'
                        : isCompleted
                        ? 'text-slate-800'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage.label}
                  </p>
                  <p className="text-[11px] text-slate-500">{stage.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatusTimeline;
