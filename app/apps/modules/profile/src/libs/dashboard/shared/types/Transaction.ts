type TransactionActions =
  | 'deposit'
  | 'withdrawal'
  | 'refund'
  | 'reversal'
  | 'exchange';
type TransactionStatus = 'cancelled' | 'pending' | 'rejected' | 'success';

export type Transaction = {
  id: number;
  action: TransactionActions;
  amount: string;
  status: TransactionStatus;
  date: string;
  currency: string;
};
