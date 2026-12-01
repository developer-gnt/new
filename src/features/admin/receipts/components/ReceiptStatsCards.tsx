import type React from 'react';
import { TrendingUp, Heart, FileText, UserCheck } from 'lucide-react';
import { formatINR, type ReceiptStatsSummary } from '../types/receipts.types';

interface ReceiptStatsCardsProps {
  stats: ReceiptStatsSummary;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const ReceiptStatsCards: React.FC<ReceiptStatsCardsProps> = ({
  stats,
  activeCategory,
  onSelectCategory,
}) => {
  const cards = [
    {
      id: 'ALL',
      title: 'Total Inward Revenue',
      count: stats.all,
      amount: stats.allAmount,
      icon: TrendingUp,
      iconColor: 'text-[#B45309]',
      iconBg: 'bg-[#FFF9E6] border border-[#FDE68A]',
      subtitle: 'All posted receipt vouchers',
    },
    {
      id: 'NGO_DONATION',
      title: 'General & NGO Donations',
      count: stats.ngoDonations,
      amount: stats.ngoAmount,
      icon: Heart,
      iconColor: 'text-[#06294D]',
      iconBg: 'bg-[#EDF2F7] border border-[#DBE5EE]',
      subtitle: 'General mission & legal aid',
    },
    {
      id: 'CAUSE_DONATION',
      title: 'Cause & Emergency Drives',
      count: stats.causeDonations,
      amount: stats.causeAmount,
      icon: FileText,
      iconColor: 'text-[#06294D]',
      iconBg: 'bg-[#EDF2F7] border border-[#DBE5EE]',
      subtitle: 'Targeted humanitarian relief',
    },
    {
      id: 'MEMBERSHIP',
      title: 'Membership & Renewals',
      count: stats.membershipAndRenewals,
      amount: stats.membershipAndRenewalsAmount,
      icon: UserCheck,
      iconColor: 'text-[#047857]',
      iconBg: 'bg-emerald-50 border border-emerald-200',
      subtitle: 'New enrollments & extensions',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full min-w-0">
      {cards.map((card) => {
        const Icon = card.icon;
        const isExplicitlyFiltered = activeCategory !== 'ALL' && activeCategory === card.id;

        return (
          <button
            key={card.id}
            type="button"
            onClick={() => {
              if (card.id === 'ALL') {
                onSelectCategory('ALL');
              } else {
                onSelectCategory(isExplicitlyFiltered ? 'ALL' : card.id);
              }
            }}
            className={`text-left bg-white rounded-xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between min-w-0 w-full overflow-hidden ${
              isExplicitlyFiltered
                ? 'border-[#06294D] ring-2 ring-[#FAD465]/70 bg-[#FAF7F0]/40 shadow-sm'
                : 'border-[#DCE4EC] shadow-xs hover:border-[#06294D]/40 hover:shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3 min-w-0 w-full">
              <span className="text-[11px] font-bold text-[#718096] uppercase tracking-[0.08em] truncate min-w-0">
                {card.title}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg} ${card.iconColor}`}
              >
                <Icon size={17} />
              </div>
            </div>

            <div className="font-sans font-extrabold tabular-nums text-xl sm:text-2xl xl:text-[26px] text-[#011F39] tracking-tight leading-none mb-3 truncate min-w-0 w-full">
              {formatINR(card.amount)}
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#EDF2F7] text-[11px] text-[#718096] min-w-0 w-full">
              <span className="truncate min-w-0">{card.subtitle}</span>
              <span
                className={`px-2 py-0.5 rounded-full font-bold text-[10.5px] tabular-nums shrink-0 ${
                  isExplicitlyFiltered
                    ? 'bg-[#06294D] text-[#FAD465]'
                    : 'bg-[#EDF2F7] text-[#06294D]'
                }`}
              >
                {card.count} {card.count === 1 ? 'slip' : 'slips'}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
