import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, TrendingUp, FileText, ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import type {
  BalanceSheetSummaryResponse,
  ProfitLossSummaryResponse,
  TrialBalanceSummaryResponse,
} from '../types/reports.types';

interface FinancialStatementsNavProps {
  tbSummary?: TrialBalanceSummaryResponse;
  plSummary?: ProfitLossSummaryResponse;
  bsSummary?: BalanceSheetSummaryResponse;
}

const formatINR = (val: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
};

export const FinancialStatementsNav: React.FC<FinancialStatementsNavProps> = ({
  tbSummary,
  plSummary,
  bsSummary,
}) => {
  const navigate = useNavigate();
  const isSurplus = (plSummary?.result_type ?? 'SURPLUS') === 'SURPLUS';

  return (
    <div className="space-y-4 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3 w-full min-w-0">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-slate-900 font-serif truncate">
            Financial Statements & Detailed Reports
          </h3>
          <p className="text-xs text-slate-500 truncate">
            Full General Ledger statutory statements, audit trails, and reconciliation sheets.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/admin/accounting')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors shadow-sm self-start sm:self-auto shrink-0 cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#011F39]" />
          Go to General Ledger & Accounts
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-4 sm:gap-5 w-full min-w-0">
        {/* STATEMENT 1: TRIAL BALANCE */}
        <div
          onClick={() => navigate('/admin/reports/trial-balance')}
          className="h-full bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-blue-300 cursor-pointer transition-all flex flex-col justify-between group w-full min-w-0 overflow-hidden"
        >
          <div className="w-full min-w-0">
            <div className="flex items-start justify-between gap-2 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform shrink-0">
                  <Scale className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                    Trial Balance
                  </h4>
                  <p className="text-xs text-slate-500 truncate">Debit & Credit Ledger Check</p>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold shrink-0 ${
                  tbSummary?.is_balanced
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                <ShieldCheck className="h-3 w-3" />
                {tbSummary?.is_balanced ? 'Balanced' : 'Out of Balance'}
              </span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-1 sm:gap-2 mt-4 sm:mt-5 py-2.5 sm:py-3 border-y border-slate-100 text-center w-full min-w-0">
              <div className="min-w-0">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Total Debit
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-800 font-mono block mt-0.5 truncate">
                  {tbSummary ? formatINR(tbSummary.total_debit) : '—'}
                </span>
              </div>
              <div className="border-l border-slate-100 min-w-0 pl-1">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Total Credit
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-800 font-mono block mt-0.5 truncate">
                  {tbSummary ? formatINR(tbSummary.total_credit) : '—'}
                </span>
              </div>
              <div className="border-l border-slate-100 min-w-0 pl-1">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Difference
                </span>
                <span
                  className={`text-[11px] sm:text-xs font-bold font-mono block mt-0.5 truncate ${
                    (tbSummary?.difference ?? 0) === 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {tbSummary ? formatINR(tbSummary.difference) : '—'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
            <span>View Detailed Trial Balance</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {/* STATEMENT 2: PROFIT & LOSS */}
        <div
          onClick={() => navigate('/admin/reports/profit-loss')}
          className="h-full bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-emerald-300 cursor-pointer transition-all flex flex-col justify-between group w-full min-w-0 overflow-hidden"
        >
          <div className="w-full min-w-0">
            <div className="flex items-start justify-between gap-2 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform shrink-0">
                  <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                    Profit & Loss Statement
                  </h4>
                  <p className="text-xs text-slate-500 truncate">Income Statement & Surplus</p>
                </div>
              </div>
              <span
                className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold shrink-0 ${
                  isSurplus
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {isSurplus ? 'Surplus' : 'Deficit'}
              </span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-1 sm:gap-2 mt-4 sm:mt-5 py-2.5 sm:py-3 border-y border-slate-100 text-center w-full min-w-0">
              <div className="min-w-0">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Total Income
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-emerald-600 font-mono block mt-0.5 truncate">
                  {plSummary ? formatINR(plSummary.total_income) : '—'}
                </span>
              </div>
              <div className="border-l border-slate-100 min-w-0 pl-1">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Total Expense
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-rose-600 font-mono block mt-0.5 truncate">
                  {plSummary ? formatINR(plSummary.total_expenses) : '—'}
                </span>
              </div>
              <div className="border-l border-slate-100 min-w-0 pl-1">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  {isSurplus ? 'Net Surplus' : 'Net Deficit'}
                </span>
                <span
                  className={`text-[11px] sm:text-xs font-bold font-mono block mt-0.5 truncate ${
                    isSurplus ? 'text-emerald-700 font-extrabold' : 'text-rose-700 font-extrabold'
                  }`}
                >
                  {plSummary ? formatINR(plSummary.net_result) : '—'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-emerald-600 font-medium group-hover:translate-x-1 transition-transform">
            <span>View Full Income Statement</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {/* STATEMENT 3: BALANCE SHEET */}
        <div
          onClick={() => navigate('/admin/reports/balance-sheet')}
          className="h-full bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-purple-300 cursor-pointer transition-all flex flex-col justify-between group w-full min-w-0 overflow-hidden"
        >
          <div className="w-full min-w-0">
            <div className="flex items-start justify-between gap-2 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-105 transition-transform shrink-0">
                  <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-purple-700 transition-colors truncate">
                    Balance Sheet
                  </h4>
                  <p className="text-xs text-slate-500 truncate">Assets, Liabilities & Reserves</p>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold shrink-0 ${
                  bsSummary?.is_balanced
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                <ShieldCheck className="h-3 w-3" />
                {bsSummary?.is_balanced ? 'Balanced' : 'Out of Balance'}
              </span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-1 sm:gap-2 mt-4 sm:mt-5 py-2.5 sm:py-3 border-y border-slate-100 text-center w-full min-w-0">
              <div className="min-w-0">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Total Assets
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-800 font-mono block mt-0.5 truncate">
                  {bsSummary ? formatINR(bsSummary.total_assets) : '—'}
                </span>
              </div>
              <div className="border-l border-slate-100 min-w-0 pl-1">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Liabilities & Eq
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-800 font-mono block mt-0.5 truncate">
                  {bsSummary ? formatINR(bsSummary.total_liabilities_and_equity) : '—'}
                </span>
              </div>
              <div className="border-l border-slate-100 min-w-0 pl-1">
                <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider block truncate">
                  Difference
                </span>
                <span
                  className={`text-[11px] sm:text-xs font-bold font-mono block mt-0.5 truncate ${
                    (bsSummary?.difference ?? 0) === 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {bsSummary ? formatINR(bsSummary.difference) : '—'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-purple-600 font-medium group-hover:translate-x-1 transition-transform">
            <span>View Statutory Balance Sheet</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
