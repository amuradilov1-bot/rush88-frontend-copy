'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import logoSrc from '../../public/images/logo.svg';
import giftIconSrc from '../../public/images/gift-icon.png';

import { Header, Toggle, Button } from '@rush88/ui';
import { BTCIcon, Deposit, DropdownIcon, AddIcon } from '@rush88/ui';
import {
  HeaderHamburgerIcon,
  NotificationIcon,
  SearchIcon,
  HeaderSidemenuButton,
} from '../../icons';
import type { DepositProps } from '@rush88/ui';

import {
  signInOutButtonWrapper,
  iconBoxWrapper,
  depositWrap,
  depositBtn,
  mobileDepositBtn,
  sidemenuButtonStyles,
  depositWrapSpacer,
  giftNotificationWrapper,
} from './Rush88Header.styles';
import Link from 'next/link';

export type Rush88HeaderProps = {
  isAuthenticated?: boolean;
  balance?: string;
  onToggleChange?: (value: string) => void;

  cryptoData?: DepositProps['cryptoData'];
  currencies?: DepositProps['currencies'];
};

const TOGGLE_OPTIONS = [
  { value: 'casino', label: 'Casino' },
  { value: 'sports', label: 'Sports' },
];

const TOGGLE_DEFAULT_VALUE = 'casino';

const logo = <Image src={logoSrc} alt="Rush88 Logo" width={263} height={50} />;

export const Rush88Header = ({
  isAuthenticated,
  balance = '1 000 000.00',
  onToggleChange,
  cryptoData,
  currencies,
}: Rush88HeaderProps) => {
  const [selectedValue, setSelectedValue] =
    useState<string>(TOGGLE_DEFAULT_VALUE);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const { t } = useTranslation('shell');

  const toggleDepositDropdown = () => setIsDepositOpen(v => !v);

  const handleChange = (value: string) => {
    setSelectedValue(value);
    onToggleChange?.(value);
  };

  const leftSlot = (
    <>
      <button className={sidemenuButtonStyles}>
        <HeaderSidemenuButton />
      </button>

      <div className="hidden md:block">
        <Toggle
          options={TOGGLE_OPTIONS}
          value={selectedValue}
          onChange={handleChange}
          variant="primary"
        />
      </div>
    </>
  );

  const rightSlot = (
    <>
      <div className="hidden md:block">
        <button className={iconBoxWrapper}>
          <SearchIcon />
        </button>
      </div>

      {!isAuthenticated && (
        <div className={signInOutButtonWrapper}>
          {/* TODO: Add proper link from some routes config file */}
          <Link href="/account/login">
            <Button variant="primary" vector>
              {t('header.signin')}
            </Button>
          </Link>
          {/* TODO: Add proper link from some routes config file */}
          <Link href="/account/register">
            <Button variant="secondary" vector>
              {t('header.signup')}
            </Button>
          </Link>
        </div>
      )}

      {isAuthenticated && (
        <>
          <div className="relative">
            <div className={depositWrap}>
              <div
                className={depositWrapSpacer}
                onClick={toggleDepositDropdown}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-white md:text-sm">
                    {balance}
                  </span>
                  <BTCIcon />
                </div>
                <DropdownIcon />
              </div>

              <Button
                variant="secondary"
                size="md"
                className={depositBtn}
                vector
              >
                {t('deposit.makeDeposit')}
              </Button>

              <Button className={mobileDepositBtn}>
                <AddIcon />
              </Button>
            </div>

            {isDepositOpen && (
              <div className="absolute top-full left-0 mt-1 w-full">
                <Deposit cryptoData={cryptoData} currencies={currencies} />
              </div>
            )}
          </div>

          <button className={`${iconBoxWrapper} bg-side-menu-300`}>
            <div className="relative">
              <Image src={giftIconSrc} alt="Gift Icon" width={34} height={34} />
              <span className={giftNotificationWrapper}>12</span>
            </div>
          </button>

          <div className="hidden md:block">
            <button className={iconBoxWrapper}>
              <NotificationIcon />
            </button>
          </div>
        </>
      )}

      <button className={iconBoxWrapper}>
        <HeaderHamburgerIcon />
      </button>
    </>
  );

  return <Header logo={logo} leftSlot={leftSlot} rightSlot={rightSlot} />;
};
