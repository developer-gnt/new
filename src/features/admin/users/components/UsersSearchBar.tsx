import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface UsersSearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterClick: () => void;
  activeFilterCount?: number;
}

export const UsersSearchBar: React.FC<UsersSearchBarProps> = ({
  searchQuery,
  onSearchChange,
  onFilterClick,
  activeFilterCount = 0,
}) => {
  return (
    <div className="flex items-center gap-2 sm:gap-2.5 w-full min-w-0">
      {/* Search Input Box */}
      <div className="relative flex-1 min-w-0">
        <Search
          size={17}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search by name, email, phone, ID..."
          className="w-full h-10 pl-10 pr-9 text-xs sm:text-[13.5px] rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#06294D]/20 focus:border-[#06294D] transition-all box-border"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Filter Button */}
      <button
        type="button"
        onClick={onFilterClick}
        className={`h-10 px-3.5 sm:px-4 text-xs sm:text-[13px] font-semibold rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 shadow-2xs ${
          activeFilterCount > 0
            ? 'border-[#06294D] bg-[#06294D]/5 text-[#06294D] font-bold'
            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
        }`}
      >
        <SlidersHorizontal size={14} className={activeFilterCount > 0 ? 'text-[#06294D]' : 'text-slate-500'} />
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <span className="w-5 h-5 rounded-full bg-[#06294D] text-[#FAD465] text-[11px] font-bold inline-flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </button>
    </div>
  );
};
