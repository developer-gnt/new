import type React from 'react';
import { MessageSquare, Clock, CheckCircle2, Archive, AlertCircle } from 'lucide-react';
import type { TicketStatsData } from '../types/support.types';

interface SupportStatsCardsProps {
  stats: TicketStatsData;
  activeTab: string;
  onSelectTab: (tabKey: any) => void;
}

export const SupportStatsCards: React.FC<SupportStatsCardsProps> = ({
  stats,
  activeTab,
  onSelectTab,
}) => {
  const cards = [
    {
      id: 'ALL',
      title: 'Total Tickets',
      count: stats.total,
      subtitle: 'All support grievances',
      icon: MessageSquare,
      accentColor: '#011F39',
      bgColor: '#EDF2F7',
      borderColor: '#DCE4EC',
      activeBorder: '#011F39',
      activeBg: '#F8FAFC',
    },
    {
      id: 'SUBMITTED',
      title: 'Open',
      count: stats.open,
      subtitle: 'Awaiting review',
      icon: AlertCircle,
      accentColor: '#D97706',
      bgColor: '#FFF9E6',
      borderColor: '#FDE68A',
      activeBorder: '#D97706',
      activeBg: '#FFFDF7',
    },
    {
      id: 'UNDER_REVIEW',
      title: 'In Progress',
      count: stats.inProgress,
      subtitle: 'Under investigation',
      icon: Clock,
      accentColor: '#0284C7',
      bgColor: '#EFF6FF',
      borderColor: '#BAE6FD',
      activeBorder: '#0284C7',
      activeBg: '#F0F9FF',
    },
    {
      id: 'RESOLVED',
      title: 'Resolved',
      count: stats.resolved,
      subtitle: 'Delivered solutions',
      icon: CheckCircle2,
      accentColor: '#16A34A',
      bgColor: '#F0FDF4',
      borderColor: '#BBF7D0',
      activeBorder: '#16A34A',
      activeBg: '#F0FDF4',
    },
    {
      id: 'CLOSED',
      title: 'Closed',
      count: stats.closed,
      subtitle: 'Archived cases',
      icon: Archive,
      accentColor: '#475569',
      bgColor: '#F1F5F9',
      borderColor: '#CBD5E1',
      activeBorder: '#475569',
      activeBg: '#F8FAFC',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5 mb-5 w-full min-w-0 max-w-full">
      {cards.map((c, index) => {
        const Icon = c.icon;
        const isActive = activeTab === c.id;
        // On mobile 2-col layout, the 5th card spans full width for a balanced layout
        const isFifthCard = index === 4;

        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelectTab(c.id)}
            className={`support-stat-card relative flex flex-col justify-between w-full min-w-0 box-border p-3 sm:p-4 rounded-xl sm:rounded-2xl border text-left cursor-pointer transition-all overflow-hidden ${
              isFifthCard ? 'col-span-2 lg:col-span-1' : 'col-span-1'
            }`}
            style={{
              backgroundColor: isActive ? c.activeBg : '#FFFFFF',
              borderColor: isActive ? c.activeBorder : '#E2E8F0',
              boxShadow: isActive
                ? `0 6px 18px -4px ${c.accentColor}26, 0 2px 4px rgba(0, 0, 0, 0.04)`
                : '0 1px 3px rgba(0, 0, 0, 0.04)',
              transform: isActive ? 'translateY(-1px)' : 'none',
              minHeight: '92px',
            }}
          >
            {/* Top Accent Strip for Active Card */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] transition-all rounded-t-xl"
              style={{
                backgroundColor: isActive ? c.activeBorder : 'transparent',
              }}
            />

            <div className="flex items-start justify-between gap-2 w-full min-w-0 mb-2">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[10px] sm:text-[11.5px] font-bold text-slate-500 uppercase tracking-wider truncate block mb-1">
                  {c.title}
                </span>
                <div
                  className="font-extrabold text-xl sm:text-2xl lg:text-3xl leading-none tracking-tight"
                  style={{ color: c.accentColor }}
                >
                  {c.count}
                </div>
              </div>

              <div
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl shrink-0 flex items-center justify-center transition-transform"
                style={{
                  backgroundColor: c.bgColor,
                  color: c.accentColor,
                  border: `1px solid ${c.borderColor}`,
                }}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>

            <div className="flex items-center justify-between gap-1.5 w-full min-w-0 mt-auto pt-1">
              <span className="text-[10px] sm:text-[11px] text-slate-500 truncate block flex-1 leading-tight">
                {c.subtitle}
              </span>
              {isActive && (
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: c.accentColor }}
                />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};
