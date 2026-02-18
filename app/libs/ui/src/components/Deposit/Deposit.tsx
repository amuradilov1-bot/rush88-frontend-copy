'use client';

import ReactCountryFlag from 'react-country-flag';
import {
  btnBoxWrap,
  btnStyles,
  contryCheckboxStyle,
  depositDropdown,
  depositLineWrap,
} from './Deposit.style';
import {
  Checkbox,
  BuyCryptoIcon,
  MakeDepositIcon,
  WalletSettingsIcon,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../index';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export type DepositProps = {
  cryptoData?: { symbol: string; amount: string; icon: React.ReactNode }[];
  currencies?: {
    value: string;
    countryCode: string;
    amount: string;
    label: string;
  }[];
  casinoBonus?: string;
  sportsBonus?: string;
  totalBalance?: string;
  onDepositClick?: () => void;
  onBuyCryptoClick?: () => void;
  onWalletSettingsClick?: () => void;
};

export const Deposit = ({
  cryptoData = [],
  currencies = [],
  casinoBonus = '00.00',
  sportsBonus = '00.00',
  totalBalance = '0.00000000',
  onDepositClick,
  onBuyCryptoClick,
  onWalletSettingsClick,
}: DepositProps) => {
  const { t } = useTranslation('common');

  const createFlag = (countryCode: string, label: string) => (
    <ReactCountryFlag
      countryCode={countryCode}
      svg
      title={`${label} flag`}
      style={{ width: '21px', height: '15px', borderRadius: '2px' }}
    />
  );

  return (
    <div className={depositDropdown}>
      <div className="px-2">
        <div className={depositLineWrap}>
          <span>{t('deposit.casinoBonus')}:</span>
          <span>{casinoBonus}</span>
        </div>
        <div className={depositLineWrap}>
          <span>{t('deposit.sportsBonus')}:</span>
          <span>{sportsBonus}</span>
        </div>
        <div className={depositLineWrap}>
          <span>{t('deposit.totalBalance')}:</span>
          <span>{totalBalance}</span>
        </div>
      </div>

      <div className="mt-4">
        <Tabs variant="theme" defaultValue="tab1">
          <TabsList className="bg-tertiary-450 mb-2 w-full overflow-hidden rounded-sm">
            <TabsTrigger value="tab1" className="h-9 w-1/2 py-2.5">
              <span className="text-xs">Crypto</span>
            </TabsTrigger>
            <TabsTrigger value="tab2" className="h-9 w-1/2 py-2.5">
              <span className="text-xs">Money</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent className="text-white" value="tab1">
            {cryptoData.map(currency => (
              <div key={currency.symbol} className={contryCheckboxStyle}>
                <span>{currency.amount}</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white opacity-65">
                    {currency.symbol}
                  </span>
                  <span className="flex items-center justify-center">
                    {currency.icon}
                  </span>
                  <Checkbox />
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent className="text-white" value="tab2">
            {currencies.map(currency => (
              <div key={currency.value} className={contryCheckboxStyle}>
                <span>{currency.amount}</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white opacity-65">
                    {currency.value}
                  </span>
                  <span className="flex items-center justify-center">
                    {createFlag(currency.countryCode, currency.label)}
                  </span>
                  <Checkbox />
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <div className={btnBoxWrap}>
        <Link href="/" className={btnStyles} onClick={onDepositClick}>
          {t('deposit.makeDeposit')}
          <MakeDepositIcon />
        </Link>

        <Link href="/" className={btnStyles} onClick={onBuyCryptoClick}>
          {t('deposit.buyCrypto')}
          <BuyCryptoIcon />
        </Link>

        <Link href="/" className={btnStyles} onClick={onWalletSettingsClick}>
          {t('deposit.walletSettings')}
          <WalletSettingsIcon />
        </Link>
      </div>
    </div>
  );
};
