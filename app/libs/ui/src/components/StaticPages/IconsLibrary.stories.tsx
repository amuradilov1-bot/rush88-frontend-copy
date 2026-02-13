import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps, ComponentType } from 'react';
import { StaticPage } from './StaticPage';
import * as Icons from '../../icons';

const iconEntries = Object.entries(Icons)
  .filter(([, IconComponent]) => typeof IconComponent === 'function')
  .sort(([firstIconName], [secondIconName]) =>
    firstIconName.localeCompare(secondIconName),
  );

const meta: Meta<typeof StaticPage> = {
  title: 'Pages/Library/Icons',
  component: StaticPage,
  args: {
    title: 'Icon library',
  },
};

export default meta;
type Story = StoryObj<typeof StaticPage>;

export const AllIcons: Story = {
  render: args => (
    <StaticPage title={args.title}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {iconEntries.map(([iconName, IconComponent]) => {
          const Icon = IconComponent as ComponentType<ComponentProps<'svg'>>;

          return (
            <div
              key={iconName}
              className="rounded-md border border-neutral-700 bg-neutral-900 p-3"
            >
              <div className="mb-2 flex h-12 items-center justify-center text-white">
                <Icon width={24} height={24} />
              </div>
              <p className="text-xs break-words text-neutral-300">{iconName}</p>
            </div>
          );
        })}
      </div>
    </StaticPage>
  ),
};
