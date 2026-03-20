import { JsonData } from '@casino/shared-types';

export type GetCurrencyExchangeParams = {
  from: string;
  to: string;
};
export type CurrencyExchangeItem = {
  id: number;
  code_from: string;
  code_to: string;
  exchange: string;
  created_at: string;
};
export type GetCurrencyExchangeResponse = JsonData<CurrencyExchangeItem[]>;
