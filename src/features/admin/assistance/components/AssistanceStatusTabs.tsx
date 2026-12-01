import type React from 'react';
import type { AssistanceTabKey, AssistanceSummaryStats } from '../types/assistance.types';

interface AssistanceStatusTabsProps {
  selectedTab: AssistanceTabKey;
  onSelectTab: (tab: AssistanceTabKey) => void;
  stats: AssistanceSummaryStats;
}

export const AssistanceStatusTabs: React.FC<AssistanceStatusTabsProps> = ({
  selectedTab,
  onSelectTab,
  stats,
}) => {
  const tabs: { key: AssistanceTabKey; label: string; count: number }[] = [
    { key: 'ALL', label: 'All Causes', count: stats.total || 0 },
    { key: 'ACTIVE', label: 'Active Fundraising', count: stats.active || 0 },
    { key: 'UNDER_REVIEW', label: 'Pending Review', count: stats.underReview || 0 },
    { key: 'URGENT', label: 'Urgent Relief', count: stats.urgent || 0 },
    { key: 'COMPLETED', label: 'Fully Funded / Closed', count: stats.completed || 0 },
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
