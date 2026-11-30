import React from 'react';
import { Users, HeartHandshake, MessageSquare, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import type { AnalyticsKpiData, DatePresetKey } from '../types/reports.types';

interface ReportKpiCardsProps {
  kpis?: AnalyticsKpiData;
  selectedPreset: DatePresetKey;
}

const formatINR = (val: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(val);
};

export const ReportKpiCards: React.FC<ReportKpiCardsProps> = ({ kpis, selectedPreset }) => {
  const getPeriodComparisonLabel = (): string => {
    switch (selectedPreset) {
      case 'THIS_MONTH':
        return 'vs last month';
      case 'LAST_MONTH':
        return 'vs prev month';
      case 'THIS_QUARTER':
        return 'vs last quarter';
      case 'THIS_FY':
        return 'vs last FY';
      case 'LAST_FY':
        return 'vs prev FY';
      default:
        return 'vs prev period';
    }
  };

  const periodLabel = getPeriodComparisonLabel();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-5 sm:mb-6 w-full min-w-0">
      {/* Card 1: Total Users */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-3 sm:p-5 shadow-xs hover:shadow-sm transition-shadow w-full min-w-0 overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-1 mb-2">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate min-w-0">Total Users</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
              <Users className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
          </div>
          <div className="text-base sm:text-2xl lg:text-3xl font-bold text-slate-900 font-serif leading-none mb-1 truncate">
            {kpis?.total_users != null ? kpis.total_users.toLocaleString('en-IN') : '—'}
          </div>
        </div>
        <div className="mt-1.5 pt-1.5 sm:pt-2 border-t border-slate-100 flex items-center text-[10px] sm:text-xs truncate min-w-0">
          {(kpis?.users_growth_pct ?? 0) >= 0 ? (
            <span className="inline-flex items-center text-emerald-600 font-medium shrink-0">
              <TrendingUp className="h-3 w-3 mr-0.5" />
              +{kpis?.users_growth_pct}%
            </span>
          ) : (
            <span className="inline-flex items-center text-rose-600 font-medium shrink-0">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {kpis?.users_growth_pct}%
            </span>
          )}
          <span className="text-slate-400 ml-1.5 truncate min-w-0">{periodLabel}</span>
        </div>
      </div>

      {/* Card 2: Total Donations */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-3 sm:p-5 shadow-xs hover:shadow-sm transition-shadow w-full min-w-0 overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-1 mb-2">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate min-w-0">Total Donations</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
              <HeartHandshake className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
          </div>
          <div className="text-base sm:text-2xl lg:text-3xl font-bold text-slate-900 font-serif leading-none mb-1 truncate">
            {kpis ? formatINR(kpis.total_donations_amount) : '—'}
          </div>
        </div>
        <div className="mt-1.5 pt-1.5 sm:pt-2 border-t border-slate-100 flex items-center text-[10px] sm:text-xs truncate min-w-0">
          {(kpis?.donations_growth_pct ?? 0) >= 0 ? (
            <span className="inline-flex items-center text-emerald-600 font-medium shrink-0">
              <TrendingUp className="h-3 w-3 mr-0.5" />
              +{kpis?.donations_growth_pct}%
            </span>
          ) : (
            <span className="inline-flex items-center text-rose-600 font-medium shrink-0">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {kpis?.donations_growth_pct}%
            </span>
          )}
          <span className="text-slate-400 ml-1.5 truncate min-w-0">{periodLabel}</span>
        </div>
      </div>

      {/* Card 3: Total Complaints */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-3 sm:p-5 shadow-xs hover:shadow-sm transition-shadow w-full min-w-0 overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-1 mb-2">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate min-w-0">Total Complaints</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-rose-50 flex items-center justify-center text-rose-600 shrink-0">
              <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
          </div>
          <div className="text-base sm:text-2xl lg:text-3xl font-bold text-slate-900 font-serif leading-none mb-1 truncate">
            {kpis?.total_complaints != null ? kpis.total_complaints.toLocaleString('en-IN') : '—'}
          </div>
        </div>
        <div className="mt-1.5 pt-1.5 sm:pt-2 border-t border-slate-100 flex items-center text-[10px] sm:text-xs truncate min-w-0">
          {(kpis?.complaints_growth_pct ?? 0) <= 0 ? (
            <span className="inline-flex items-center text-emerald-600 font-medium shrink-0">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {kpis?.complaints_growth_pct}%
            </span>
          ) : (
            <span className="inline-flex items-center text-rose-600 font-medium shrink-0">
              <TrendingUp className="h-3 w-3 mr-0.5" />
              +{kpis?.complaints_growth_pct}%
            </span>
          )}
          <span className="text-slate-400 ml-1.5 truncate min-w-0">{periodLabel}</span>
        </div>
      </div>

      {/* Card 4: Total Events */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-3 sm:p-5 shadow-xs hover:shadow-sm transition-shadow w-full min-w-0 overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-1 mb-2">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate min-w-0">Total Events</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
          </div>
          <div className="text-base sm:text-2xl lg:text-3xl font-bold text-slate-900 font-serif leading-none mb-1 truncate">
            {kpis?.total_events != null ? kpis.total_events.toLocaleString('en-IN') : '—'}
          </div>
        </div>
        <div className="mt-1.5 pt-1.5 sm:pt-2 border-t border-slate-100 flex items-center text-[10px] sm:text-xs truncate min-w-0">
          {(kpis?.events_growth_pct ?? 0) >= 0 ? (
            <span className="inline-flex items-center text-emerald-600 font-medium shrink-0">
              <TrendingUp className="h-3 w-3 mr-0.5" />
              +{kpis?.events_growth_pct}%
            </span>
          ) : (
            <span className="inline-flex items-center text-rose-600 font-medium shrink-0">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {kpis?.events_growth_pct}%
            </span>
          )}
          <span className="text-slate-400 ml-1.5 truncate min-w-0">{periodLabel}</span>
        </div>
      </div>
    </div>
  );
};
