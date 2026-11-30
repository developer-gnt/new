import type React from 'react';
import { TICKET_TABS, type TicketTabKey } from '../types/support.types';

interface SupportStatusTabsProps {
  activeTab: TicketTabKey;
  onSelectTab: (tab: TicketTabKey) => void;
  counts: Record<TicketTabKey, number>;
}

export const SupportStatusTabs: React.FC<SupportStatusTabsProps> = ({
  activeTab,
  onSelectTab,
  counts,
}) => {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-1 mb-4 border-b border-slate-200 no-scrollbar touch-pan-x w-full min-w-0"
      style={{
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
      }}
    >
      {TICKET_TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        const count = counts[tab.key] ?? 0;

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelectTab(tab.key)}
            className="shrink-0 inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border text-xs sm:text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap shadow-2xs"
            style={{
              backgroundColor: isActive ? '#011F39' : '#FFFFFF',
              color: isActive ? '#FFFFFF' : '#34516D',
              borderColor: isActive ? '#011F39' : '#DCE4EC',
            }}
          >
            <span>{tab.label}</span>
            <span
              className="text-[10.5px] font-bold px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: isActive ? '#FAD465' : '#EDF2F7',
                color: isActive ? '#011F39' : '#475569',
              }}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
