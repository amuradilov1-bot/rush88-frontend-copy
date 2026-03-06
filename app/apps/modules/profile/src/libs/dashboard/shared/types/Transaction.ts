type TransactionActions = 'deposit' | 'withdrawal';
type TransactionStatus = 'success' | 'fail';

export type Transaction = {
  id: number;
  action: TransactionActions;
  amount: string;
  status: TransactionStatus;
  date: string;
};
