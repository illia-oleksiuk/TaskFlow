import type { Filter } from '../types';

interface FilterBarProps {
  active: Filter;
  onChange: (filter: Filter) => void;
  counts: Record<Filter, number>;
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function FilterBar({ active, onChange, counts }: FilterBarProps) {
  return (
    <div className="flex gap-1 rounded-xl bg-slate-100 p-1" role="tablist">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          role="tab"
          aria-selected={active === value}
          onClick={() => onChange(value)}
          className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition sm:flex-none sm:px-4 ${
            active === value
              ? 'bg-white text-slate-800 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {label}
          <span
            className={`ml-1.5 rounded-full px-1.5 py-0.5 text-xs ${
              active === value
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-200 text-slate-500'
            }`}
          >
            {counts[value]}
          </span>
        </button>
      ))}
    </div>
  );
}
