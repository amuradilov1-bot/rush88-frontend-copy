import type { Meta, StoryObj } from '@storybook/react';
import { StatisticTile } from './StatisticTile';
import { Button } from '../Button';
import { Casino } from '../../icons';

const meta: Meta<typeof StatisticTile> = {
  title: 'Components/StatisticTile',
  component: StatisticTile,
  args: {
    title: 'Title',
    description: 'Description',
    highlighted: false,
    rightPart: <Button>Button</Button>,
  },
};

export default meta;
type Story = StoryObj<typeof StatisticTile>;

export const DefaultTile: Story = {
  render: args => <StatisticTile {...args} />,
};

export const TileWithIcon: Story = {
  args: { icon: <Casino /> },
  render: args => <StatisticTile {...args} />,
};

export const HighlightedTile: Story = {
  args: { highlighted: true },
  render: args => <StatisticTile {...args} />,
};

export const CustomTile: Story = {
  args: { highlighted: true },
  render: args => (
    <StatisticTile {...args}>
      <div className="flex w-full items-center">
        <div className="mr-2">
          <Casino />
        </div>
        <div className="text-body-md grow font-semibold text-white/67">
          <p className="flex justify-between">
            <span>Cashback</span>
            <span>Level 7</span>
          </p>
          <div className="flex items-center justify-between">
            <span className="text-body-lg text-primary-700 font-bold">2%</span>
            <div className="flex items-center">
              <Casino />
              <span className="text-secondary-200 text-body-lg font-semibold">
                3%
              </span>
            </div>
          </div>
        </div>
      </div>
    </StatisticTile>
  ),
};
