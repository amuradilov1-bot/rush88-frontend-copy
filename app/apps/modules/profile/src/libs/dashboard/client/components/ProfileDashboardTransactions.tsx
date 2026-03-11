'use client';

import { Button, Table } from '@rush88/ui';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Transaction } from '../../shared';

type ProfileDashboardTransactionsProps = {
  transactions: Transaction[];
  defaultVisibleRows?: number;
  maxVisibleRows?: number;
  step?: number;
};

const ProfileDashboardTransactions = ({
  transactions,
  defaultVisibleRows = 5,
  maxVisibleRows = 50,
  step = 5,
}: ProfileDashboardTransactionsProps) => {
  const { t } = useTranslation('common');
  const safeMaxVisibleRows = Math.min(maxVisibleRows, 50);

  const cappedTransactions = useMemo(() => {
    return transactions.slice(0, safeMaxVisibleRows);
  }, [transactions, safeMaxVisibleRows]);

  const [visibleCount, setVisibleCount] = useState(defaultVisibleRows);

  const visibleTransactions = useMemo(() => {
    return cappedTransactions.slice(0, visibleCount);
  }, [cappedTransactions, visibleCount]);

  const canLoadMore = visibleCount < cappedTransactions.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + step, cappedTransactions.length));
  };

  const handleShowLess = () => {
    setVisibleCount(defaultVisibleRows);
  };

  const showMoreText = t('profile.dashboard.showMore', {
    defaultValue: 'Show more',
  });
  const showLessText = t('profile.dashboard.showLess', {
    defaultValue: 'Show less',
  });

  return (
    <div className="w-full overflow-x-auto">
      <Table.Root
        striped={false}
        className="md:text-body-md text-[11px] font-semibold md:min-w-full [&_tbody]:bg-transparent"
      >
        <Table.Header>
          <Table.Row className="hidden md:table-row">
            <Table.Head className="text-tertiary-50">
              {t('profile.dashboard.action', { defaultValue: 'Action' })}
            </Table.Head>
            <Table.Head className="text-tertiary-50">
              {t('profile.dashboard.amount', { defaultValue: 'Amount' })}
            </Table.Head>
            <Table.Head className="text-tertiary-50">
              {t('profile.dashboard.status', { defaultValue: 'Status' })}
            </Table.Head>
            <Table.Head className="text-tertiary-50">
              {t('profile.dashboard.date', { defaultValue: 'Date' })}
            </Table.Head>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {visibleTransactions.map(transaction => {
            const { action, amount, status, date, currency } = transaction;

            return (
              <Table.Row key={transaction.id} className="odd:bg-tertiary-710">
                <Table.Cell className="rounded-l-md whitespace-nowrap capitalize">
                  {action}
                </Table.Cell>

                <Table.Cell className="whitespace-nowrap">
                  {amount} {currency}
                </Table.Cell>

                <Table.Cell
                  className={`whitespace-nowrap capitalize ${
                    status === 'success' ? 'text-green-border' : ''
                  }`}
                >
                  {status}
                </Table.Cell>

                <Table.Cell
                  width={'12%'}
                  className="rounded-r-md whitespace-nowrap"
                >
                  {date}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>

      {cappedTransactions.length > defaultVisibleRows && (
        <div className="mt-3 flex justify-center gap-3">
          {canLoadMore ? (
            <Button
              aria-label={showMoreText}
              onClick={handleLoadMore}
              size="sm"
              variant="tertiary"
              className="text-body-sm bg-gradient-tertiary-105 hover:bg-gradient-tertiary-110 text-white/80"
            >
              {showMoreText}
            </Button>
          ) : (
            <Button
              aria-label={showLessText}
              onClick={handleShowLess}
              size="sm"
              variant="tertiary"
              className="text-body-sm bg-gradient-tertiary-105 hover:bg-gradient-tertiary-110 text-white/80"
            >
              {showLessText}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileDashboardTransactions;
