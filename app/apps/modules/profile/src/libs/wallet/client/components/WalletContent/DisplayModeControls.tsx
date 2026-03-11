import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Switch, Select, cn, Text } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import { DisplayMode, FiatCurrency } from '@/libs/wallet/shared/types';

type DisplayModeControlsProps = {
  displayMode: DisplayMode;
  fiatCurrency: FiatCurrency;
  onDisplayModeChange: (mode: DisplayMode) => void;
  onFiatCurrencyChange: (currency: FiatCurrency) => void;
};

export const DisplayModeControls = ({
  displayMode,
  fiatCurrency,
  onDisplayModeChange,
  onFiatCurrencyChange,
}: DisplayModeControlsProps) => {
  const { t } = useTranslation('wallet');

  const FIAT_OPTIONS = [
    {
      value: FiatCurrency.EUR,
      label: t('walletContent.displayMode.currencies.EUR'),
    },
    {
      value: FiatCurrency.USD,
      label: t('walletContent.displayMode.currencies.USD'),
    },
  ];

  return (
    <LayoutGroup>
      <section className="flex min-h-16 flex-col items-center gap-2 sm:min-h-10.5 sm:flex-row">
        <label className="flex shrink-0 cursor-pointer items-center gap-2">
          <Switch
            checked={displayMode === DisplayMode.fiat}
            onCheckedChange={checked =>
              onDisplayModeChange(
                checked ? DisplayMode.fiat : DisplayMode.crypto,
              )
            }
          />
          <Text
            variant="bodySm"
            className="font-semibold whitespace-nowrap text-white select-none"
          >
            {t('walletContent.displayMode.showInFiat')}
          </Text>
        </label>
        <AnimatePresence mode="popLayout">
          {displayMode === DisplayMode.fiat && (
            <motion.div
              key="fiat-select"
              data-testid="fiat-select-wrapper"
              layout="position"
              className={cn('w-full sm:w-30')}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Select
                options={FIAT_OPTIONS}
                value={fiatCurrency}
                onValueChange={value =>
                  onFiatCurrencyChange(value as FiatCurrency)
                }
                placeholder={t(
                  'walletContent.displayMode.fiatCurrencyPlaceholder',
                )}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
};
