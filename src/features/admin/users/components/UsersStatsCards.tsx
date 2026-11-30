import React from 'react';
import type { UserStats, UserStatus } from '../types/user.types';
import { Users, UserCheck, Clock, ShieldAlert } from 'lucide-react';

interface UsersStatsCardsProps {
  stats: UserStats;
  selectedStatus: 'all' | UserStatus;
  onSelectStatus: (status: 'all' | UserStatus) => void;
  activeRole?: string;
}

export const UsersStatsCards: React.FC<UsersStatsCardsProps> = ({
  stats,
  selectedStatus,
  onSelectStatus,
  activeRole = 'all',
}) => {
  const totalTitle =
    activeRole === 'member'
      ? 'Total Members'
      : activeRole === 'seeker'
      ? 'Total Seekers'
      : activeRole === 'admin'
      ? 'Total Admins'
      : activeRole === 'general'
      ? 'General Users'
      : activeRole === 'donor'
      ? 'Total Donors'
      : 'Total Users';

  const totalSubtitle =
    activeRole === 'member'
      ? `${stats.active} active, ${stats.pending} pending`
      : activeRole === 'seeker'
      ? `${stats.active} approved, ${stats.pending} awaiting review`
      : activeRole === 'admin'
      ? `${stats.active} active administrators`
      : activeRole === 'general'
      ? `${stats.active} active citizen accounts`
      : activeRole === 'donor'
      ? `${stats.active} registered donors`
      : `${stats.membersCount} members, ${stats.seekersCount} seekers`;

  const activeSubtitle =
    activeRole === 'seeker'
      ? 'Approved donation seekers'
      : activeRole === 'member'
      ? 'Verified active members'
      : 'Verified accounts in good standing';

  const pendingSubtitle =
    activeRole === 'seeker'
      ? 'Awaiting seeker verification'
      : activeRole === 'member'
      ? 'Awaiting membership approval'
      : 'Awaiting KYC / seeker approval';

  const cards = [
    {
      key: 'all' as const,
      title: totalTitle,
      count: stats.total,
      subtitle: totalSubtitle,
      icon: Users,
      color: '#06294D',
      bgLight: '#FAF7F0',
      borderActive: '#FAD465',
    },
    {
      key: 'active' as const,
      title: 'Active / Approved',
      count: stats.active,
      subtitle: activeSubtitle,
      icon: UserCheck,
      color: '#059669',
      bgLight: '#ECFDF5',
      borderActive: '#059669',
    },
    {
      key: 'pending' as const,
      title: 'Pending Review',
      count: stats.pending,
      subtitle: pendingSubtitle,
      icon: Clock,
      color: '#D97706',
      bgLight: '#FFFBEB',
      borderActive: '#D97706',
    },
    {
      key: 'blocked' as const,
      title: 'Blocked Users',
      count: stats.blocked,
      subtitle: 'Suspended or restricted access',
      icon: ShieldAlert,
      color: '#DC2626',
      bgLight: '#FEF2F2',
      borderActive: '#DC2626',
    },
  ];

  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6 w-full min-w-0"
    >
      {cards.map(card => {
        const isSelected = selectedStatus === card.key;
        const Icon = card.icon;

        return (
          <div
            key={card.key}
            onClick={() => onSelectStatus(isSelected && card.key !== 'all' ? 'all' : card.key)}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4.5 border transition-all duration-150 cursor-pointer flex flex-col justify-between min-w-0 w-full hover:shadow-md"
            style={{
              borderColor: isSelected ? card.borderActive : '#E2E8F0',
              borderWidth: isSelected ? '2px' : '1px',
              boxShadow: isSelected
                ? '0 6px 18px rgba(6, 41, 77, 0.08)'
                : '0 1px 3px rgba(0, 0, 0, 0.03)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 sm:mb-2.5 min-w-0 w-full">
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider truncate min-w-0">
                  {card.title}
                </span>
                <div
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: card.bgLight,
                    color: card.color,
                    border: `1px solid ${card.borderActive}30`,
                  }}
                >
                  <Icon size={15} className="sm:hidden" />
                  <Icon size={19} strokeWidth={2.5} className="hidden sm:block" />
                </div>
              </div>

              <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#06294D] tracking-tight leading-none mb-1">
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

