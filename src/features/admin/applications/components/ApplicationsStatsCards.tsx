import React from 'react';
import type { ApplicationStatsData, ApplicationStatus } from '../types/applications.types';
import { FileText, Clock3, CheckCircle2, AlertCircle } from 'lucide-react';

interface ApplicationsStatsCardsProps {
  stats: ApplicationStatsData;
  selectedStatus: 'all' | ApplicationStatus;
  onSelectStatus: (status: 'all' | ApplicationStatus) => void;
}

export const ApplicationsStatsCards: React.FC<ApplicationsStatsCardsProps> = ({
  stats,
  selectedStatus,
  onSelectStatus,
}) => {
  const cards = [
    {
      key: 'all' as const,
      title: 'Total Applications',
      count: stats.total,
      subtitle: 'All incoming requests',
      icon: FileText,
      color: '#011F39',
      bgLight: '#EDF2F7',
      borderActive: '#011F39',
      ringColor: 'ring-[#011F39]/20',
    },
    {
      key: 'under_review' as const,
      title: 'Under Review',
      count: stats.underReview,
      subtitle: 'Awaiting admin verification',
      icon: Clock3,
      color: '#D97706',
      bgLight: '#FFFBEB',
      borderActive: '#D97706',
      ringColor: 'ring-amber-500/20',
    },
    {
      key: 'approved' as const,
      title: 'Approved',
      count: stats.approved,
      subtitle: 'Verified & approved',
      icon: CheckCircle2,
      color: '#059669',
      bgLight: '#ECFDF5',
      borderActive: '#059669',
      ringColor: 'ring-emerald-500/20',
    },
    {
      key: 'rejected' as const,
      title: 'Rejected',
      count: stats.rejected,
      subtitle: 'Declined or incomplete',
      icon: AlertCircle,
      color: '#DC2626',
      bgLight: '#FEF2F2',
      borderActive: '#DC2626',
      ringColor: 'ring-red-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6 w-full min-w-0">
      {cards.map(card => {
        const isSelected = selectedStatus === card.key;
        const Icon = card.icon;

        return (
          <div
            key={card.key}
            onClick={() => onSelectStatus(isSelected && card.key !== 'all' ? 'all' : card.key)}
            className={`bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4.5 border transition-all duration-150 cursor-pointer flex flex-col justify-between min-w-0 ${
              isSelected
                ? `ring-2 ${card.ringColor} shadow-md`
                : 'border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-sm'
            }`}
            style={{
              borderColor: isSelected ? card.borderActive : undefined,
              borderWidth: isSelected ? '2px' : '1px',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 sm:mb-2.5">
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider truncate min-w-0">
                  {card.title}
                </span>
                <div
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: card.bgLight, color: card.color }}
                >
                  <Icon size={15} className="sm:hidden" />
                  <Icon size={19} className="hidden sm:block" />
                </div>
              </div>

              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#011F39] tracking-tight leading-none mb-1">
                {card.count.toLocaleString()}
              </div>
            </div>

            <div className="text-[11px] sm:text-xs text-slate-500 font-medium truncate pt-1 sm:pt-2 border-t border-slate-100 mt-1.5 sm:mt-2">
              {card.subtitle}
            </div>
          </div>
        );
      })}
    </div>
  );
};
