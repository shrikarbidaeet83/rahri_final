'use client';

import { useState, useRef, useEffect } from 'react';

interface FilterState {
  bhkTypes: string[];
  statuses: string[];
  budgets: string[];
}

interface ProjectFiltersProps {
  onApply: (filters: FilterState) => void;
  initial?: FilterState;
}

const STATUS_OPTIONS = [
  { label: 'Show New Launches', value: 'Pre-launch' },
  { label: 'Ready Possession', value: 'Ready to Move' },
];

const BHK_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK'];
const BUDGET_OPTIONS = ['80L - 1.2 Cr', '1.2 Cr - 2 Cr', '2 Cr - 4 Cr', '4 Cr - 6 Cr', '6 Cr+'];

function useIsMobile () {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const listener = () => setIsMobile(mq.matches);
    mq.addEventListener('change', listener);
    const id = requestAnimationFrame(() => setIsMobile(mq.matches));
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener('change', listener);
    };
  }, []);
  return isMobile;
}

export default function ProjectFilters ({ onApply, initial }: ProjectFiltersProps) {
  const [open, setOpen] = useState(false);
  const [bhkTypes, setBhkTypes] = useState<string[]>(initial?.bhkTypes || []);
  const [statuses, setStatuses] = useState<string[]>(initial?.statuses || []);
  const [budgets, setBudgets] = useState<string[]>(initial?.budgets || []);
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    function handleClick (e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    setBhkTypes(initial?.bhkTypes || []);
    setStatuses(initial?.statuses || []);
    setBudgets(initial?.budgets || []);
  }, [initial]);

  const toggleBhk = (val: string) => {
    setBhkTypes((prev) => prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]);
  };

  const toggleStatus = (val: string) => {
    setStatuses((prev) => prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]);
  };

  const clearAll = () => {
    setBhkTypes([]);
    setStatuses([]);
    setBudgets([]);
    onApply({ bhkTypes: [], statuses: [], budgets: [] });
  };

  const toggleBudget = (val: string) => {
    setBudgets((prev) => prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]);
  };

  const setBudgetSingle = (val: string) => {
    setBudgets((prev) => (prev[0] === val ? [] : [val]));
  };

  const apply = () => {
    onApply({ bhkTypes, statuses, budgets });
    setOpen(false);
  };

  const filterCount = bhkTypes.length + statuses.length + budgets.length;
  const hasFilters = filterCount > 0;

  const triggerContent = (
    <>
      <svg className="w-4 h-4 shrink-0 text-current" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
      </svg>
      {hasFilters ? (
        <>
          <span>Applied Filters: {filterCount}</span>
          <span className="opacity-80 font-normal text-xs">Edit</span>
        </>
      ) : (
        <span>Filter by</span>
      )}
    </>
  );

  return (
    <>
      {/* On mobile this wrapper takes no space (FAB is fixed); on desktop it contains dropdown */}
      <div className="relative w-0 h-0 overflow-visible shrink-0 md:w-auto md:h-auto" ref={ref}>
        {/* Desktop: inline trigger in header */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="hidden md:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl border border-(--line-soft) bg-(--bg-1) shadow-sm text-(--color-primary) text-sm font-semibold transition-colors hover:bg-(--color-primary-soft)"
        >
          {triggerContent}
        </button>

        {open && (
          <>
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close filters backdrop"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
            />

            {/* Panel */}
            <div
              className="
        fixed inset-x-0 bottom-0 z-50
        max-h-[85vh] overflow-y-auto
        bg-white rounded-t-2xl shadow-xl border border-gray-200 p-5
        md:absolute md:bottom-auto md:left-auto md:right-0 md:top-full md:mt-2 md:w-80 md:max-h-none md:rounded-xl
      "
            >
              {/* Drag handle (mobile) */}
              <div className="w-10 h-1.5 bg-gray-300 rounded-full mx-auto mb-4 md:hidden" />

              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">Filter by</h4>
                <button type="button" onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Status */}
              <div className="flex flex-wrap gap-3 mb-5">
                {STATUS_OPTIONS.map((opt) => (
                  <label key={opt.value} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={statuses.includes(opt.value)}
                      onChange={() => toggleStatus(opt.value)}
                      className="rounded border-gray-300"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>

              {/* Budget: radio on mobile, checkboxes on desktop */}
              <p className="text-sm font-medium text-gray-900 mb-2">Budget</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {BUDGET_OPTIONS.map((budget) => (
                  <label key={budget} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type={isMobile ? 'radio' : 'checkbox'}
                      name={isMobile ? 'budget-mobile' : undefined}
                      checked={isMobile ? budgets[0] === budget : budgets.includes(budget)}
                      onChange={() => (isMobile ? setBudgetSingle(budget) : toggleBudget(budget))}
                      className="rounded border-gray-300"
                    />
                    {budget}
                  </label>
                ))}
              </div>

              {/* BHK */}
              <p className="text-sm font-medium text-gray-900 mb-2">BHK</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {BHK_OPTIONS.map((bhk) => (
                  <label key={bhk} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={bhkTypes.includes(bhk)}
                      onChange={() => toggleBhk(bhk)}
                      className="rounded border-gray-300"
                    />
                    {bhk}
                  </label>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={clearAll}
                  className="pub-btn pub-btn-secondary flex-1 justify-center"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={apply}
                  disabled={!hasFilters}
                  className="pub-btn pub-btn-primary flex-1 justify-center"
                >
                  Apply Filter
                </button>
              </div>
            </div>
          </>
        )}

      </div>

      {/* Mobile only: fixed FAB at bottom */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="
    fixed bottom-0 left-0 right-0 z-30 md:hidden
    flex items-center justify-center gap-2.5 pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] px-4
    bg-white
    text-[#3F83FF]
    text-sm font-semibold
    shadow-lg
    border-t border-gray-200
  "
          aria-label={hasFilters ? `Applied filters: ${filterCount}. Edit.` : 'Filter by'}
        >
          <svg
            className="w-4 h-4 shrink-0 text-[#3F83FF]"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>

          {hasFilters ? (
            <>
              <span>Applied Filters: {filterCount}</span>
              <span className="opacity-80 font-normal text-xs">Edit</span>
            </>
          ) : (
            <span>Filter by</span>
          )}
        </button>
      )}
    </>
  );
}

