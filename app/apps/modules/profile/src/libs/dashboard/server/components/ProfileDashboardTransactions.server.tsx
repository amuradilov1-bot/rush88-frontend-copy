import ProfileDashboardBlockTitle from '../../client/components/ProfileDashboardBlockTitle';
import { getTranslation } from '@/libs/i18n';
import ProfileDashboardTransactions from '../../client/components/ProfileDashboardTransactions';
import { Transaction } from '../../shared';

// TODO: replace TRANSACTIONS with real data.
const TRANSACTIONS = [
  {
    id: 1,
    action: 'deposit',
    amount: '1200',
    status: 'success',
    date: '25.05.2025',
    currency: 'USDT',
  },
  {
    id: 2,
    action: 'withdrawal',
    amount: '1200',
    status: 'cancelled',
    date: '25.05.2025',
    currency: 'TRY',
  },
  {
    id: 3,
    action: 'withdrawal',
    amount: '1200',
    status: 'rejected',
    date: '25.05.2025',
    currency: 'EUR',
  },
  {
    id: 4,
    action: 'deposit',
    amount: '1200',
    status: 'pending',
    date: '25.05.2025',
    currency: 'USDT',
  },
  {
    id: 5,
    action: 'deposit',
    amount: '1200',
    status: 'success',
    date: '25.05.2025',
    currency: 'TRY',
  },
  {
    id: 6,
    action: 'withdrawal',
    amount: '1200',
    status: 'success',
    date: '25.05.2025',
    currency: 'TRY',
  },
  {
    id: 7,
    action: 'deposit',
    amount: '1200',
    status: 'success',
    date: '25.05.2025',
    currency: 'EUR',
  },
  {
    id: 8,
    action: 'deposit',
    amount: '1200',
    status: 'success',
    date: '25.05.2025',
    currency: 'EUR',
  },
  {
    id: 9,
    action: 'deposit',
    amount: '1200',
    status: 'success',
    date: '25.05.2025',
    currency: 'USDT',
  },
  {
    id: 10,
    action: 'deposit',
    amount: '1200',
    status: 'success',
    date: '25.05.2025',
    currency: 'TRY',
  },
] as Transaction[];

const ProfileDashboardTransactionsServer = async () => {
  const { t } = await getTranslation(['common']);

  return (
    <div className="mt-10 gap-2">
      <ProfileDashboardBlockTitle
        text={t('profile.dashboard.transactions', {
          defaultValue: 'Transactions',
        })}
      />
      <ProfileDashboardTransactions transactions={TRANSACTIONS} />
    </div>
  );
};

export default ProfileDashboardTransactionsServer;
