import type { Meta, StoryObj } from '@storybook/react';
import { StaticPage } from './StaticPage';
import { AboutUsPage, PrivacyPolicyPage } from './index';

const meta: Meta<typeof StaticPage> = {
  title: 'Pages/StaticPages',
  component: StaticPage,
  args: {
    title: 'Test title for static page',
  },
};

export default meta;
type Story = StoryObj<typeof StaticPage>;

export const StaticInfo: Story = {
  render: args => (
    <StaticPage title={args.title}>
      <AboutUsPage />
    </StaticPage>
  ),
};

export const StaticWithTabs: Story = {
  render: args => (
    <StaticPage title={args.title}>
      <PrivacyPolicyPage />
    </StaticPage>
  ),
};
