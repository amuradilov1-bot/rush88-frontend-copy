import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs';
import { Popular } from '../../icons';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  args: {
    variant: 'default',
    defaultValue: 'tab1',
  },
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['default', 'image'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const TabsComponent: Story = {
  render: args => (
    <div className="bg-tertiary-700 px-2 py-3">
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value={'tab1'}>
            <Popular />
            <span>Popular</span>
          </TabsTrigger>
          <TabsTrigger value={'tab2'}>
            <Popular />
            <span>Football</span>
          </TabsTrigger>
          <TabsTrigger value={'tab3'}>
            <Popular />
            <span>Basketball</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent className={'text-white'} value={'tab1'}>
          CONTENT OF TAB 1
        </TabsContent>
        <TabsContent className={'text-white'} value={'tab2'}>
          CONTENT OF TAB 2
        </TabsContent>
        <TabsContent className={'text-white'} value={'tab3'}>
          CONTENT OF TAB 3
        </TabsContent>
      </Tabs>
    </div>
  ),
};
