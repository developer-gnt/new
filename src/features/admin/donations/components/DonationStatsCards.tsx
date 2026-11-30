import React from 'react';
import { Banknote, Users, HeartHandshake, RefreshCw } from 'lucide-react';
import type { DonationStatItem } from '../types/donations.types';

interface DonationStatsCardsProps {
  stats: DonationStatItem[];
}

export const DonationStatsCards: React.FC<DonationStatsCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-5 sm:mb-6 w-full min-w-0">
      {stats.map((stat, idx) => {
        const isFirst = idx === 0;
        const isSecond = idx === 1;
        const isThird = idx === 2;

        const iconBg = isFirst
          ? 'bg-[#011F39]/10 text-[#011F39]'
          : isSecond
          ? 'bg-amber-100 text-amber-700'
          : isThird
          ? 'bg-emerald-100 text-emerald-700'
          : 'bg-[#FAD465]/30 text-[#011F39]';

        const IconComponent = isFirst
          ? Banknote
          : isSecond
          ? Users
          : isThird
          ? HeartHandshake
          : RefreshCw;

        return (
          <div
            key={stat.id}
            className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs hover:shadow-sm transition-shadow w-full min-w-0 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-2 min-w-0">
                <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate min-w-0">
                  {stat.label}
                </span>
                <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
                  <IconComponent className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              </div>
              <div className="text-base sm:text-2xl lg:text-3xl font-bold text-slate-900 font-serif leading-none mb-1 truncate">
                {stat.value}
              </div>
            </div>
            <div className="mt-1 pt-1.5 sm:pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-xs text-slate-500 min-w-0">
              <span className="truncate min-w-0">{stat.supportText}</span>
              {stat.subLabel && (
                <span className="text-slate-400 text-[9.5px] sm:text-[10px] shrink-0 ml-1 hidden md:inline truncate">{stat.subLabel}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
