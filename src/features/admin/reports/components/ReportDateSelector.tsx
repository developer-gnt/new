import React, { useState } from 'react';
import { Calendar, SlidersHorizontal } from 'lucide-react';
import type { DatePresetKey, DateRangePreset } from '../types/reports.types';
import { getDatePresets } from '../data/reportsFixtures';
import { CustomDateModal } from './CustomDateModal';

interface ReportDateSelectorProps {
  selectedPreset: DatePresetKey;
  startDate: string;
  endDate: string;
  onSelectPreset: (presetKey: DatePresetKey) => void;
  onApplyCustom: (startDate: string, endDate: string) => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  subText?: string;
}

export const ReportDateSelector: React.FC<ReportDateSelectorProps> = ({
  selectedPreset,
  startDate,
  endDate,
  onSelectPreset,
  onApplyCustom,
  subText,
}) => {
  const presets: DateRangePreset[] = getDatePresets();
  const [customModalOpen, setCustomModalOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3 sm:p-4 w-full min-w-0 box-border overflow-hidden">
      {/* Mobile Top Row: Period Label on Left, Active Date Range on Right (< md) */}
      <div className="flex md:hidden items-center justify-between gap-1.5 mb-2.5 w-full min-w-0 flex-wrap">
        <span className="text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5 shrink-0">
          <Calendar className="h-3.5 w-3.5 text-[#011F39]" />
          <span>Period:</span>
        </span>
        <div className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-mono font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg shrink-0 max-w-full">
          {subText || (
            <span className="truncate">
              <strong className="text-slate-900">{startDate}</strong>{' '}
              <span className="text-slate-400 font-sans text-[9px] sm:text-[10px]">to</span>{' '}
              <strong className="text-slate-900">{endDate}</strong>
            </span>
          )}
        </div>
      </div>

      {/* Main Bar: Presets Track (scrollable on mobile, inline on desktop) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 w-full min-w-0">
        {/* Preset Chips */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar touch-pan-x w-full min-w-0"
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
          }}
        >
          <span className="hidden md:flex text-xs font-bold text-slate-600 uppercase tracking-wider mr-1.5 items-center gap-1.5 shrink-0">
            <Calendar className="h-3.5 w-3.5 text-[#011F39]" />
            <span>Period:</span>
          </span>

          {presets.map(p => {
            const isActive = selectedPreset === p.key;
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => onSelectPreset(p.key)}
                className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#011F39] text-[#FAD465] shadow-xs font-bold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                {p.label}
              </button>
            );
          })}

          {/* Custom Option */}
          <button
            type="button"
            onClick={() => setCustomModalOpen(true)}
            className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedPreset === 'CUSTOM'
                ? 'bg-[#011F39] text-[#FAD465] shadow-xs font-bold'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            <SlidersHorizontal className="h-3 w-3" />
            <span>Custom</span>
          </button>
        </div>

        {/* Desktop Right Side: Active Range Badge (>= md) */}
        <div className="hidden md:flex items-center gap-2 shrink-0 ml-3">
          <div className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg shrink-0">
            {subText || (
              <span>
                <strong className="text-slate-900">{startDate}</strong>{' '}
                <span className="text-slate-400 font-sans">to</span>{' '}
                <strong className="text-slate-900">{endDate}</strong>
              </span>
            )}
          </div>
        </div>
      </div>

      <CustomDateModal
        isOpen={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        initialStartDate={startDate}
        initialEndDate={endDate}
        onApply={onApplyCustom}
      />
    </div>
  );
};
