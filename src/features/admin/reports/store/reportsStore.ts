import { useSyncExternalStore } from 'react';
import type {
  BalanceSheetReportResponse,
  BalanceSheetSummaryResponse,
  DatePresetKey,
  ProfitLossReportResponse,
  ProfitLossSummaryResponse,
  ReportsAnalyticsResponse,
  TrialBalanceReportResponse,
  TrialBalanceSummaryResponse,
} from '../types/reports.types';
import {
  getDatePresets,
  getDefaultDatePreset,
} from '../data/reportsFixtures';
import { reportsService } from '../services/reportsService';

const EMPTY_ANALYTICS: ReportsAnalyticsResponse = {
  kpis: {
    total_users: 0,
    users_growth_pct: 0,
    total_donations_amount: 0,
    donations_growth_pct: 0,
    total_donations_count: 0,
    total_complaints: 0,
    complaints_growth_pct: 0,
    total_events: 0,
    events_growth_pct: 0,
  },
  user_growth: [],
  user_distribution: [],
  donations_overview: {
    total_amount: 0,
    growth_pct: 0,
    total_donations: 0,
    donations_count_growth_pct: 0,
    timeline: [],
  },
  complaints_overview: {
    total: 0,
    resolved: 0,
    in_progress: 0,
    pending: 0,
    growth_pct: 0,
    resolved_pct: 0,
    in_progress_pct: 0,
    pending_pct: 0,
    timeline: [],
  },
  top_content: { rights: [], blogs: [], news: [] },
  events_overview: {
    total_events: 0,
    events_growth_pct: 0,
    total_registrations: 0,
    registrations_growth_pct: 0,
    avg_attendance_pct: 0,
    timeline: [],
  },
};

const EMPTY_TRIAL_BALANCE: TrialBalanceReportResponse = {
  as_of_date: '',
  accounts: [],
  total_debit: 0,
  total_credit: 0,
  total_gross_debit: 0,
  total_gross_credit: 0,
  difference: 0,
  is_balanced: true,
};

const EMPTY_TRIAL_BALANCE_SUMMARY: TrialBalanceSummaryResponse = {
  as_of_date: '',
  total_debit: 0,
  total_credit: 0,
  difference: 0,
  is_balanced: true,
  total_accounts: 0,
  by_account_type: {},
};

const EMPTY_PROFIT_LOSS: ProfitLossReportResponse = {
  from_date: '',
  to_date: '',
  income: { items: [], total: 0 },
  expenses: { items: [], total: 0 },
  total_income: 0,
  total_expenses: 0,
  net_result: 0,
  net_profit_loss: 0,
  result_type: 'SURPLUS',
};

const EMPTY_PROFIT_LOSS_SUMMARY: ProfitLossSummaryResponse = {
  from_date: '',
  to_date: '',
  total_income: 0,
  total_expenses: 0,
  net_result: 0,
  net_profit_loss: 0,
  result_type: 'SURPLUS',
  income_accounts_count: 0,
  expense_accounts_count: 0,
};

const EMPTY_BALANCE_SHEET: BalanceSheetReportResponse = {
  as_of_date: '',
  assets: { items: [], total: 0 },
  liabilities: { items: [], total: 0 },
  equity: { items: [], total_equity_accounts: 0, current_surplus_deficit: 0, total: 0 },
  total_assets: 0,
  total_liabilities: 0,
  total_equity: 0,
  total_liabilities_and_equity: 0,
  difference: 0,
  is_balanced: true,
};

const EMPTY_BALANCE_SHEET_SUMMARY: BalanceSheetSummaryResponse = {
  as_of_date: '',
  total_assets: 0,
  total_liabilities: 0,
  total_equity: 0,
  current_surplus_deficit: 0,
  total_liabilities_and_equity: 0,
  difference: 0,
  is_balanced: true,
  asset_accounts_count: 0,
  liability_accounts_count: 0,
  equity_accounts_count: 0,
};

export interface ReportsStoreState {
  selectedPreset: DatePresetKey;
  startDate: string;
  endDate: string;
  asOfDate: string;
  analytics: ReportsAnalyticsResponse;
  trialBalance: TrialBalanceReportResponse;
  trialBalanceSummary: TrialBalanceSummaryResponse;
  profitLoss: ProfitLossReportResponse;
  profitLossSummary: ProfitLossSummaryResponse;
  balanceSheet: BalanceSheetReportResponse;
  balanceSheetSummary: BalanceSheetSummaryResponse;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
}

type Listener = () => void;

class ReportsStore {
  private selectedPreset: DatePresetKey;
  private startDate: string;
  private endDate: string;
  private asOfDate: string;
  private analytics: ReportsAnalyticsResponse = EMPTY_ANALYTICS;
  private trialBalance: TrialBalanceReportResponse = EMPTY_TRIAL_BALANCE;
  private trialBalanceSummary: TrialBalanceSummaryResponse = EMPTY_TRIAL_BALANCE_SUMMARY;
  private profitLoss: ProfitLossReportResponse = EMPTY_PROFIT_LOSS;
  private profitLossSummary: ProfitLossSummaryResponse = EMPTY_PROFIT_LOSS_SUMMARY;
  private balanceSheet: BalanceSheetReportResponse = EMPTY_BALANCE_SHEET;
  private balanceSheetSummary: BalanceSheetSummaryResponse = EMPTY_BALANCE_SHEET_SUMMARY;
  private isLoading = false;
  private isRefreshing = false;
  private error: string | null = null;
  private listeners = new Set<Listener>();
  private cachedSnapshot: ReportsStoreState;

  constructor() {
    const defaultPreset = getDefaultDatePreset();
    this.selectedPreset = defaultPreset.key;
    this.startDate = defaultPreset.startDate;
    this.endDate = defaultPreset.endDate;
    this.asOfDate = defaultPreset.asOfDate;

    this.cachedSnapshot = {
      selectedPreset: this.selectedPreset,
      startDate: this.startDate,
      endDate: this.endDate,
      asOfDate: this.asOfDate,
      analytics: this.analytics,
      trialBalance: this.trialBalance,
      trialBalanceSummary: this.trialBalanceSummary,
      profitLoss: this.profitLoss,
      profitLossSummary: this.profitLossSummary,
      balanceSheet: this.balanceSheet,
      balanceSheetSummary: this.balanceSheetSummary,
      isLoading: this.isLoading,
      isRefreshing: this.isRefreshing,
      error: this.error,
    };
  }

  private emit(): void {
    this.cachedSnapshot = {
      selectedPreset: this.selectedPreset,
      startDate: this.startDate,
      endDate: this.endDate,
      asOfDate: this.asOfDate,
      analytics: this.analytics,
      trialBalance: this.trialBalance,
      trialBalanceSummary: this.trialBalanceSummary,
      profitLoss: this.profitLoss,
      profitLossSummary: this.profitLossSummary,
      balanceSheet: this.balanceSheet,
      balanceSheetSummary: this.balanceSheetSummary,
      isLoading: this.isLoading,
      isRefreshing: this.isRefreshing,
      error: this.error,
    };
    for (const listener of this.listeners) {
      listener();
    }
  }

  public subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  public getSnapshot = (): ReportsStoreState => {
    return this.cachedSnapshot;
  };

  public setPreset(
    presetKey: DatePresetKey,
    customRange?: { startDate: string; endDate: string; asOfDate?: string }
  ): void {
    this.selectedPreset = presetKey;
    if (presetKey === 'CUSTOM' && customRange) {
      this.startDate = customRange.startDate;
      this.endDate = customRange.endDate;
      this.asOfDate = customRange.asOfDate || customRange.endDate;
    } else {
      const presets = getDatePresets();
      const match = presets.find(p => p.key === presetKey);
      if (match) {
        this.startDate = match.startDate;
        this.endDate = match.endDate;
        this.asOfDate = match.asOfDate;
      }
    }
    this.emit();
    // Auto-fetch data for the new period
    this.refreshAll();
  }

  public setCustomDateRange(startDate: string, endDate: string): void {
    this.selectedPreset = 'CUSTOM';
    this.startDate = startDate;
    this.endDate = endDate;
    this.asOfDate = endDate;
    this.emit();
    this.refreshAll();
  }

  public setAsOfDate(asOfDate: string): void {
    this.asOfDate = asOfDate;
    this.emit();
    this.fetchTrialBalance();
    this.fetchBalanceSheet();
  }

  public async fetchAnalytics(): Promise<void> {
    try {
      const res = await reportsService.getAnalytics({
        start_date: this.startDate,
        end_date: this.endDate,
      });
      this.analytics = res;
      this.error = null;
    } catch (err: any) {
      this.error = err.message || 'Failed to fetch analytics';
    } finally {
      this.emit();
    }
  }

  public async fetchTrialBalance(includeZeroBalances = false, accountType = 'ALL'): Promise<void> {
    try {
      const [tb, summary] = await Promise.all([
        reportsService.getTrialBalance({
          as_of_date: this.asOfDate,
          include_zero_balances: includeZeroBalances,
          account_type: accountType !== 'ALL' ? accountType : undefined,
        }),
        reportsService.getTrialBalanceSummary({ as_of_date: this.asOfDate }),
      ]);
      this.trialBalance = tb;
      this.trialBalanceSummary = summary;
      this.error = null;
    } catch (err: any) {
      this.error = err.message || 'Failed to fetch trial balance';
    } finally {
      this.emit();
    }
  }

  public async fetchProfitLoss(includeZeroBalances = false): Promise<void> {
    try {
      const [pl, summary] = await Promise.all([
        reportsService.getProfitLoss({
          from_date: this.startDate,
          to_date: this.endDate,
          include_zero_balances: includeZeroBalances,
        }),
        reportsService.getProfitLossSummary({
          from_date: this.startDate,
          to_date: this.endDate,
        }),
      ]);
      this.profitLoss = pl;
      this.profitLossSummary = summary;
      this.error = null;
    } catch (err: any) {
      this.error = err.message || 'Failed to fetch profit and loss';
    } finally {
      this.emit();
    }
  }

  public async fetchBalanceSheet(): Promise<void> {
    try {
      const [bs, summary] = await Promise.all([
        reportsService.getBalanceSheet({ as_of_date: this.asOfDate }),
        reportsService.getBalanceSheetSummary({ as_of_date: this.asOfDate }),
      ]);
      this.balanceSheet = bs;
      this.balanceSheetSummary = summary;
      this.error = null;
    } catch (err: any) {
      this.error = err.message || 'Failed to fetch balance sheet';
    } finally {
      this.emit();
    }
  }

  public async refreshAll(): Promise<void> {
    this.isRefreshing = true;
    this.emit();
    try {
      await Promise.all([
        this.fetchAnalytics(),
        this.fetchTrialBalance(),
        this.fetchProfitLoss(),
        this.fetchBalanceSheet(),
      ]);
    } finally {
      this.isRefreshing = false;
      this.emit();
    }
  }
}

export const reportsStore = new ReportsStore();

export function useReportsStore(): ReportsStoreState {
  return useSyncExternalStore(reportsStore.subscribe, reportsStore.getSnapshot);
}
