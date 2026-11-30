import type {
  ReceiptEntryItem,
  IncomeAccountInfo,
  ReceivedInAccountInfo,
} from '../types/receipts.types';

export const STANDARD_INCOME_ACCOUNTS: IncomeAccountInfo[] = [
  {
    id: '00000000-0000-4000-8000-000000000753',
    account_code: '4001',
    account_name: 'Membership Income',
  },
  {
    id: '00000000-0000-4000-8000-000000000754',
    account_code: '4002',
    account_name: 'Renewal Income',
  },
  {
    id: '00000000-0000-4000-8000-000000000755',
    account_code: '4003',
    account_name: 'Donation Income',
  },
  {
    id: '00000000-0000-4000-8000-000000000756',
    account_code: '4004',
    account_name: 'Other Income',
  },
];

export const STANDARD_RECEIVED_IN_ACCOUNTS: ReceivedInAccountInfo[] = [
  {
    id: '00000000-0000-4000-8000-000000000751',
    account_code: '1001',
    account_name: 'Bank',
  },
  {
    id: '00000000-0000-4000-8000-000000000752',
    account_code: '1002',
    account_name: 'Cash',
  },
];

export const INITIAL_RECEIPT_ENTRIES: ReceiptEntryItem[] = [];
