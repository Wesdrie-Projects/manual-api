export interface XTransaction {
  id: string;
  name: string;
  description: string | null;
  date: Date;
  source: string;
  type: 'INCOME' | 'EXPENSE';
  amount: number;
  createdAt: Date;
  updatedAt: Date;
}
