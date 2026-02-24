import { TabsList } from '@rush88/ui';
import { getTranslation } from '@/libs/i18n/getTranslation';
import { DepositButton } from './DepositButton';
import { WalletTabItem } from './WalletTabItem';
import {
  ScrollOverflowContainer,
  WalletTabsRoot,
} from '../../client/components';
import {
  WALLET_TABS,
  WalletTab,
  type WalletTabValue,
} from '@/libs/wallet/common/shared';

const TAB_LABEL_KEYS: Record<WalletTabValue, string> = {
  wallet: 'myWallet',
  transactions: 'transactionHistory',
};

export const WalletTabs = async () => {
  const { t } = await getTranslation(['wallet']);

  return (
    <WalletTabsRoot>
      <div className="flex w-full items-start">
        <ScrollOverflowContainer className="min-w-0 flex-1 overflow-hidden rounded-tl-lg">
          <TabsList>
            {WALLET_TABS.map(tab => (
              <WalletTabItem
                key={tab.value}
                value={tab.value}
                href={tab.path}
                activeTabClassName={
                  tab.value === WalletTab.wallet
                    ? 'data-[state=active]:rounded-tl-lg'
                    : undefined
                }
              >
                {t(TAB_LABEL_KEYS[tab.value])}
              </WalletTabItem>
            ))}
          </TabsList>
        </ScrollOverflowContainer>
        <DepositButton />
      </div>
    </WalletTabsRoot>
  );
};
