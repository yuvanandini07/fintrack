
export type TxnStatus =
  | 'success'
  | 'pending'
  | 'failed';

export type Transaction = {
  id: string;
  createdAt: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  merchant: string;
  status: TxnStatus;
  paymentMethod: string;
  description: string;
};
