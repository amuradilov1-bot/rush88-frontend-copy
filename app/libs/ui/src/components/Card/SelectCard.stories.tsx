import type { Meta, StoryObj } from '@storybook/react';
import { ComponentProps, useState } from 'react';
import { SelectCard } from './SelectCard';

const meta: Meta<typeof SelectCard> = {
  title: 'Components/Card/SelectCard',
  component: SelectCard,
  args: {
    icon: '🇪🇺',
    text: 'EUR',
    value: '10 000.00',
    active: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = {
  args: {
    active: true,
  },
};

const WithToggleRender = (args: ComponentProps<typeof SelectCard>) => {
  const [checked, setChecked] = useState(false);
  return <SelectCard {...args} toggleChecked={checked} onToggle={setChecked} />;
};

export const WithToggle: Story = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: args => <WithToggleRender {...(args as any)} />,
  args: {
    text: 'USD',
    icon: '🇺🇸',
    value: '0.00',
  },
};

const ActiveWithToggleRender = (args: ComponentProps<typeof SelectCard>) => {
  const [checked, setChecked] = useState(true);
  return <SelectCard {...args} toggleChecked={checked} onToggle={setChecked} />;
};

export const ActiveWithToggle: Story = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: args => <ActiveWithToggleRender {...(args as any)} />,
  args: {
    text: 'BNB',
    icon: '🔶',
    value: '10 000.00000000',
    active: true,
  },
};

export const WithActiveStatus: Story = {
  args: { withActiveStatus: true, active: false },
};

export const ActiveWithActiveStatus: Story = {
  args: { withActiveStatus: true, active: true },
};

export const WithDefaultLabel: Story = {
  args: { withActiveStatus: true, active: true, defaultLabel: 'Default' },
};

const InteractiveDefaultLabelRender = (
  args: ComponentProps<typeof SelectCard>,
) => {
  const [selectedId, setSelectedId] = useState('eur');
  const cards = [
    { id: 'eur', icon: '🇪🇺', text: 'EUR', value: '10 000.00' },
    { id: 'usd', icon: '🇺🇸', text: 'USD', value: '5 000.00' },
    { id: 'btc', icon: '₿', text: 'BTC', value: '0.00500000' },
  ];
  return (
    <div className="flex flex-col gap-2">
      {cards.map(card => (
        <SelectCard
          key={card.id}
          {...args}
          icon={card.icon}
          text={card.text}
          value={card.value}
          active={selectedId === card.id}
          onClick={() => setSelectedId(card.id)}
        />
      ))}
    </div>
  );
};

export const InteractiveDefaultLabel: Story = {
  // @ts-expect-error we do not need to provide all props for demonstration purposes
  render: args => <InteractiveDefaultLabelRender {...args} />,
  args: {
    withActiveStatus: true,
    defaultLabel: 'Default',
  },
};
