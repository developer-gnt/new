import type React from 'react';

interface ExpenseStatusTabsProps {
  activeStatus: string;
  onSelectStatus: (status: string) => void;
  counts: { all: number; posted: number; cancelled: number };
}

export const ExpenseStatusTabs: React.FC<ExpenseStatusTabsProps> = ({
  activeStatus,
  onSelectStatus,
  counts,
}) => {
  const tabs = [
    { key: 'ALL', label: 'All Vouchers', count: counts.all },
    { key: 'POSTED', label: 'Audited & Posted', count: counts.posted },
    { key: 'CANCELLED', label: 'Voided / Cancelled', count: counts.cancelled },
  ];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '4px',
        borderBottom: '1px solid #E5E7EB',
        marginBottom: '16px',
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeStatus === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelectStatus(tab.key)}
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
