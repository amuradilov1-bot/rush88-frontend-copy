import ProfileDashboardBlockTitle from '../../client/components/ProfileDashboardBlockTitle';
import { getTranslation } from '@/libs/i18n/getTranslation';
import { SandClockIcon } from '@rush88/ui';
import ProfileDashboardTransactions from '../../client/components/ProfileDashboardTransactions';
import { Transaction } from '../../shared';

// TODO: replace TRANSACTIONS with real data.
const TRANSACTIONS = [
  {
    id: 1,
    action: 'deposit',
    amount: '$ 1200',
    status: 'success',
    date: '25.05.2025',
  },
  {
    id: 2,
    action: 'withdrawal',
    amount: '$ 1200',
    status: 'cancelled',
    date: '25.05.2025',
  },
  {
    id: 3,
    action: 'withdrawal',
    amount: '$ 1200',
    status: 'rejected',
    date: '25.05.2025',
  },
  {
    id: 4,
    action: 'deposit',
    amount: '$ 1200',
    status: 'pending',
    date: '25.05.2025',
  },
  {
    id: 5,
    action: 'deposit',
    amount: '$ 1200',
    status: 'success',
    date: '25.05.2025',
  },
  {
    id: 6,
    action: 'withdrawal',
    amount: '$ 1200',
    status: 'success',
    date: '25.05.2025',
  },
  {
    id: 7,
    action: 'deposit',
    amount: '$ 1200',
    status: 'success',
    date: '25.05.2025',
  },
  {
    id: 8,
    action: 'deposit',
    amount: '$ 1200',
    status: 'success',
    date: '25.05.2025',
  },
  {
    id: 9,
    action: 'deposit',
    amount: '$ 1200',
    status: 'success',
    date: '25.05.2025',
  },
  {
    id: 10,
    action: 'deposit',
    amount: '$ 1200',
    status: 'success',
    date: '25.05.2025',
  },
] as Transaction[];

const ProfileDashboardTransactionsServer = async () => {
  const { t } = await getTranslation(['common']);

  return (
    <div className="mt-10 gap-2">
      <ProfileDashboardBlockTitle
        icon={<SandClockIcon />}
        text={t('profile.dashboard.transactions', {
          defaultValue: 'Transactions',
        })}
      />
      <ProfileDashboardTransactions transactions={TRANSACTIONS} />
    </div>
  );
};

export default ProfileDashboardTransactionsServer;
