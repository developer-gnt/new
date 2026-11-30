import type React from 'react';
import { Search, Filter, Plus, X, RotateCcw, ChevronDown } from 'lucide-react';
import { TICKET_CATEGORIES } from '../types/support.types';

interface SupportSearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedSource: string;
  onSourceChange: (source: string) => void;
  activeFilterCount: number;
  onOpenFilterModal: () => void;
  onOpenCreateModal?: () => void;
  onResetFilters?: () => void;
}

export const SupportSearchBar: React.FC<SupportSearchBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedSource,
  onSourceChange,
  activeFilterCount,
  onOpenFilterModal,
  onOpenCreateModal,
  onResetFilters,
}) => {
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'ALL' ||
    selectedSource !== 'ALL' ||
    activeFilterCount > 0;

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4 w-full min-w-0">
      {/* Search Input Box */}
      <div className="relative w-full lg:max-w-md min-w-0">
        <Search
          size={17}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search by Ticket ID, subject, citizen name, phone or email..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full h-10 pl-10 pr-9 text-xs sm:text-[13.5px] rounded-xl border border-slate-300 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#011F39]/20 focus:border-[#011F39] transition-all box-border"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
            title="Clear search text"
            aria-label="Clear search text"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter Selects & Controls Group */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-2 sm:gap-2.5 w-full lg:w-auto min-w-0">
        {/* Category Dropdown */}
        <div className="relative w-full sm:w-auto min-w-0">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full sm:w-auto h-10 px-3 pr-8 text-xs sm:text-[13px] font-medium rounded-xl border border-slate-300 bg-white text-slate-700 outline-none cursor-pointer focus:ring-2 focus:ring-[#011F39]/20 focus:border-[#011F39] transition-all appearance-none truncate"
            aria-label="Filter by grievance category"
          >
            <option value="ALL">All Categories</option>
            {TICKET_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon} {c.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
        </div>

        {/* Channel / Source Dropdown */}
        <div className="relative w-full sm:w-auto min-w-0">
          <select
            value={selectedSource}
            onChange={(e) => onSourceChange(e.target.value)}
            className="w-full sm:w-auto h-10 px-3 pr-8 text-xs sm:text-[13px] font-medium rounded-xl border border-slate-300 bg-white text-slate-700 outline-none cursor-pointer focus:ring-2 focus:ring-[#011F39]/20 focus:border-[#011F39] transition-all appearance-none truncate"
            aria-label="Filter by ticket intake channel"
          >
            <option value="ALL">All Channels</option>
            <option value="website">🌐 Website Portal</option>
            <option value="app">📱 Mobile Application</option>
            <option value="web">💻 Admin / Internal Desk</option>
          </select>
          <ChevronDown
            size={14}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
        </div>

        {/* Advanced Filters Button */}
        <button
          type="button"
          onClick={onOpenFilterModal}
          className={`h-10 px-3.5 text-xs sm:text-[13px] font-medium rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 w-full sm:w-auto ${
            activeFilterCount > 0
              ? 'border-[#011F39] bg-[#011F39]/5 text-[#011F39] font-bold'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
          title="Open advanced filtering options"
        >
          <Filter size={14} className={activeFilterCount > 0 ? 'text-[#011F39]' : 'text-slate-500'} />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#011F39] text-[#FAD465] text-[10px] font-bold flex items-center justify-center shrink-0">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Clear Filters Reset Button */}
        {hasActiveFilters && onResetFilters ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="h-10 px-3.5 text-xs sm:text-[13px] font-medium rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 transition-all cursor-pointer flex items-center justify-center gap-1.5 w-full sm:w-auto"
            title="Reset all active search and filter constraints"
          >
            <RotateCcw size={13} className="text-slate-500" />
            <span>Reset</span>
          </button>
        ) : onOpenCreateModal ? (
          /* Quick New Ticket button */
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-xl border border-transparent bg-[#FAD465] hover:bg-[#e9bf36] text-[#011F39] cursor-pointer shadow-xs hover:shadow transition-all flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0"
            title="Register new support grievance"
          >
            <Plus size={15} color="#011F39" />
            <span className="truncate">New Ticket</span>
          </button>
        ) : null}
      </div>
    </div>
  );
};
