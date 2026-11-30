import type React from 'react';
import { Users, UserCheck, Clock, UserX } from 'lucide-react';
import type { MemberStats, MemberFilterTab } from '../types/members.types';

interface MembersStatsCardsProps {
  stats: MemberStats;
  selectedTab: MemberFilterTab;
  onSelectTab: (tab: MemberFilterTab) => void;
}

export const MembersStatsCards: React.FC<MembersStatsCardsProps> = ({
  stats,
  selectedTab,
  onSelectTab,
}) => {
  const cards = [
    {
      id: 'ALL' as MemberFilterTab,
      title: 'Total Members',
      count: stats.total,
      description: 'Registered organization directory',
      icon: Users,
      color: '#011F39',
      bgColor: '#F0F4F8',
      borderColor: '#D0DBE5',
      isActive: selectedTab === 'ALL',
    },
    {
      id: 'ACTIVE' as MemberFilterTab,
      title: 'Active Members',
      count: stats.active,
      description: 'Valid, in-good-standing credentials',
      icon: UserCheck,
      color: '#00A859',
      bgColor: '#E8F8EE',
      borderColor: '#B7EB8F',
      isActive: selectedTab === 'ACTIVE',
    },
    {
      id: 'EXPIRING_SOON' as MemberFilterTab,
      title: 'Expiring Soon',
      count: stats.expiringSoon,
      description: '≤ 30 days remaining on validity',
      icon: Clock,
      color: '#D97706',
      bgColor: '#FEF7E6',
      borderColor: '#FDE68A',
      isActive: selectedTab === 'EXPIRING_SOON',
    },
    {
      id: 'INACTIVE' as MemberFilterTab,
      title: 'Inactive',
      count: stats.inactive,
      description: 'Lapsed validity or suspended',
      icon: UserX,
      color: '#DC2626',
      bgColor: '#FEF2F2',
      borderColor: '#FECACA',
      isActive: selectedTab === 'INACTIVE',
    },
  ];

  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6 w-full min-w-0"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            onClick={() => onSelectTab(card.id)}
            className={`bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4.5 border transition-all duration-200 cursor-pointer flex flex-col justify-between min-w-0 ${
              card.isActive
                ? 'shadow-md ring-2 ring-emerald-500/20'
                : 'border-slate-200/90 shadow-xs hover:border-slate-300'
            }`}
            style={{
              borderColor: card.isActive ? card.color : '#E5E7EB',
              borderWidth: card.isActive ? '2px' : '1px',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 sm:mb-2.5">
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider truncate min-w-0">
                  {card.title}
                </span>
                <div
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: card.bgColor,
                    border: `1px solid ${card.borderColor}`,
                  }}
                >
                  <Icon size={15} color={card.color} strokeWidth={2.2} className="sm:hidden" />
                  <Icon size={19} color={card.color} strokeWidth={2.2} className="hidden sm:block" />
                </div>
              </div>

              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#011F39] tracking-tight leading-none mb-1">
                {card.count.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="text-[11px] sm:text-xs text-slate-500 font-medium truncate pt-1 sm:pt-2 border-t border-slate-100 mt-1.5 sm:mt-2">
              {card.description}
            </div>
          </div>
        );
      })}
    </div>
  );
};

