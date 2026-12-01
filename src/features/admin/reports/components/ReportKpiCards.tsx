import React from 'react';
import {
  Users,
  HeartHandshake,
  MessageSquare,
  Calendar,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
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

  const cards = [
    {
      id: 'users',
      label: 'Total Users',
      value: kpis?.total_users != null ? kpis.total_users.toLocaleString('en-IN') : '—',
      pct: kpis?.users_growth_pct ?? 0,
      positiveIsGood: true,
      icon: Users,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'donations',
      label: 'Total Donations',
      value: kpis ? formatINR(kpis.total_donations_amount) : '—',
      pct: kpis?.donations_growth_pct ?? 0,
      positiveIsGood: true,
      icon: HeartHandshake,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      id: 'complaints',
      label: 'Total Complaints',
      value: kpis?.total_complaints != null ? kpis.total_complaints.toLocaleString('en-IN') : '—',
      pct: kpis?.complaints_growth_pct ?? 0,
      positiveIsGood: false,
      icon: MessageSquare,
      iconBg: 'bg-rose-50 text-rose-600',
    },
    {
      id: 'events',
      label: 'Total Events',
      value: kpis?.total_events != null ? kpis.total_events.toLocaleString('en-IN') : '—',
      pct: kpis?.events_growth_pct ?? 0,
      positiveIsGood: true,
      icon: Calendar,
      iconBg: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 items-stretch gap-2.5 sm:gap-4 mb-5 sm:mb-6 w-full min-w-0">
      {cards.map((card) => {
        const Icon = card.icon;
        const isUp = card.pct >= 0;
        const isGood = card.positiveIsGood ? isUp : !isUp;
        const TrendIcon = isUp ? TrendingUp : TrendingDown;

        return (
          <div
            key={card.id}
            className="h-full bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-3.5 sm:p-5 shadow-xs hover:shadow-sm transition-shadow w-full min-w-0 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate min-w-0">
                  {card.label}
                </span>
                <div
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 ${card.iconBg}`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#011F39] font-sans tabular-nums leading-tight mb-1 truncate">
                {card.value}
              </div>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center text-[10px] sm:text-xs truncate min-w-0">
              <span
                className={`inline-flex items-center font-semibold tabular-nums shrink-0 ${
                  isGood ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                <TrendIcon className="h-3 w-3 mr-0.5" />
                {isUp ? `+${card.pct}%` : `${card.pct}%`}
              </span>
              <span className="text-slate-400 ml-1.5 truncate min-w-0">{periodLabel}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
