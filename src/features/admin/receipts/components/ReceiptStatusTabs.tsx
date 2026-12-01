import type React from 'react';
import type { ReceiptStatsSummary } from '../types/receipts.types';

interface ReceiptStatusTabsProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  stats: ReceiptStatsSummary;
}

export const ReceiptStatusTabs: React.FC<ReceiptStatusTabsProps> = ({
  activeTab,
  onSelectTab,
  stats,
}) => {
  const tabs = [
    { id: 'ALL', label: 'All Revenue Streams', count: stats.all, dotColor: null },
    { id: 'NGO_DONATION', label: 'NGO Donations', count: stats.ngoDonations, dotColor: '#D97706' },
    { id: 'CAUSE_DONATION', label: 'Cause Drives', count: stats.causeDonations, dotColor: '#DC2626' },
    { id: 'MEMBERSHIP_PAYMENT', label: 'Membership Fees', count: stats.membership, dotColor: '#2563EB' },
    { id: 'RENEWAL_PAYMENT', label: 'Renewals', count: stats.renewals, dotColor: '#9333EA' },
  ];

  return (
    <div className="flex items-center border-b border-[#DBE5EE] px-2 sm:px-4 overflow-x-auto scrollbar-none bg-[#FAF7F0]/50">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`inline-flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs font-semibold whitespace-nowrap border-b-2 transition-all cursor-pointer shrink-0 ${
              isActive
                ? 'border-[#06294D] text-[#011F39] font-bold bg-white'
                : 'border-transparent text-[#64748B] hover:text-[#0B2F52] hover:bg-white/60'
            }`}
          >
            {tab.dotColor && (
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: tab.dotColor }}
              />
            )}
            <span>{tab.label}</span>
            <span
              className={`text-[10.5px] font-bold tabular-nums px-2 py-0.5 rounded-full leading-tight transition-colors ${
                isActive
                  ? 'bg-[#06294D] text-[#FAD465]'
                  : 'bg-[#EDF2F7] text-[#475569]'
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
