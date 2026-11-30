import React from 'react';
import type { UserTypeTabKey } from '../types/user.types';

interface UsersTypeTabsProps {
  activeTab: UserTypeTabKey;
  onTabChange: (tab: UserTypeTabKey) => void;
  counts: {
    all: number;
    admin: number;
    member: number;
    seeker: number;
    donor: number;
    general: number;
  };
}

export const UsersTypeTabs: React.FC<UsersTypeTabsProps> = ({
  activeTab,
  onTabChange,
  counts,
}) => {
  const tabs: { key: UserTypeTabKey; label: string; count: number }[] = [
    { key: 'all', label: 'All Users', count: counts.all },
    { key: 'admin', label: 'Admins', count: counts.admin },
    { key: 'member', label: 'Members', count: counts.member },
    { key: 'seeker', label: 'Donation Seekers', count: counts.seeker },
    { key: 'general', label: 'General Users', count: counts.general },
  ];

  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-1 mb-3.5 no-scrollbar touch-pan-x w-full min-w-0"
      style={{
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
      }}
    >
      {tabs.map(tab => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange(tab.key)}
            className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold cursor-pointer transition-all ${
              isActive
                ? 'bg-[#06294D] text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <span className="whitespace-nowrap">{tab.label}</span>
            <span
              className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                isActive ? 'bg-[#FAD465] text-[#06294D]' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
