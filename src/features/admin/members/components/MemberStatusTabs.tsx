import type React from 'react';
import type { MemberFilterTab, MemberStats } from '../types/members.types';

interface MemberStatusTabsProps {
  selectedTab: MemberFilterTab;
  onSelectTab: (tab: MemberFilterTab) => void;
  stats: MemberStats;
}

export const MemberStatusTabs: React.FC<MemberStatusTabsProps> = ({
  selectedTab,
  onSelectTab,
  stats,
}) => {
  const tabs: { key: MemberFilterTab; label: string; count: number }[] = [
    { key: 'ALL', label: 'All Members', count: stats.total },
    { key: 'ACTIVE', label: 'Active', count: stats.active },
    { key: 'EXPIRING_SOON', label: 'Expiring Soon', count: stats.expiringSoon },
    { key: 'INACTIVE', label: 'Inactive', count: stats.inactive },
  ];

  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-1 mb-4 border-b border-slate-200 no-scrollbar touch-pan-x w-full min-w-0"
      style={{
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
      }}
    >
      {tabs.map((tab) => {
        const isActive = selectedTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelectTab(tab.key)}
            className="shrink-0"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              border: 'none',
              background: 'transparent',
              fontSize: '14px',
              fontWeight: isActive ? 600 : 500,
              color: isActive ? '#011F39' : '#6B7280',
              borderBottom: isActive ? '3px solid #011F39' : '3px solid transparent',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
              marginBottom: '-1px',
            }}
          >
            <span>{tab.label}</span>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '2px 7px',
                borderRadius: '9999px',
                backgroundColor: isActive ? '#011F39' : '#F3F4F6',
                color: isActive ? '#FFFFFF' : '#4B5563',
              }}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

