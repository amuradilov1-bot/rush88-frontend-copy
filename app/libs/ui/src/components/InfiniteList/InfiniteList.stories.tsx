import type { Meta, StoryObj } from '@storybook/react';
import { useState, useCallback } from 'react';
import { VirtualItem } from '@tanstack/react-virtual';

import { InfiniteList, InfiniteListProps } from './InfiniteList';

const meta: Meta<typeof InfiniteList> = {
  title: 'Components/InfiniteList',
  component: InfiniteList,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    estimatedItemSize: {
      control: 'number',
    },
    overscan: {
      control: 'number',
    },
    gap: {
      control: 'number',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const generateItems = (count: number, startIndex = 0) => {
  return Array.from({ length: count }, (_, i) => ({
    id: startIndex + i,
    title: `Item ${startIndex + i + 1}`,
    description: `This is the description for item ${startIndex + i + 1}`,
    category: ['Gaming', 'Sports', 'Entertainment', 'News'][i % 4],
  }));
};

const BasicInfiniteListExample = (args: Partial<InfiniteListProps>) => {
  const [items, setItems] = useState(() => generateItems(50));
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isFetchingNextPage, setIsFetchingNextPage] = useState(false);

  const fetchNextPage = useCallback(async () => {
    if (isFetchingNextPage) return;

    setIsFetchingNextPage(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    const newItems = generateItems(20, items.length);
    setItems(prev => [...prev, ...newItems]);
    setIsFetchingNextPage(false);

    if (items.length >= 200) {
      setHasNextPage(false);
    }
  }, [items.length, isFetchingNextPage]);

  return (
    <div className="h-[400px] w-[600px] rounded-lg border">
      <InfiniteList
        {...args}
        totalCount={items.length}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        fetchNextPage={fetchNextPage}
      >
        {(virtualItem: VirtualItem) => {
          const item = items[virtualItem.index];
          if (!item) return null;

          return (
            <div className="border-b p-4 transition-colors hover:bg-gray-50">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-gray-600">{item.description}</p>
              <span className="mt-2 inline-block rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800">
                {item.category}
              </span>
            </div>
          );
        }}
      </InfiniteList>
    </div>
  );
};

export const Basic: Story = {
  render: args => <BasicInfiniteListExample {...args} />,
  args: {
    estimatedItemSize: 100,
    overscan: 5,
    gap: 0,
  },
};
