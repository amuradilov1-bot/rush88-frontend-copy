import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Button } from './Button';


const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#0b0a16' },
        { name: 'light', value: '#ffffff' },
      ],
    },
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'primaryGreen',
        'primaryOrange',
        'searchIcon',
        'giftIcon',
        'bellIcon',
      ],
      description: 'Button color variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
      description: 'Button size',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    isLoading: {
      control: 'boolean',
      description: 'Loading state with animation',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default Stories for Each Color Variant
export const primaryGreen: Story = {
  args: {
    color: 'primaryGreen',
    children: 'Sign in',
  },
};

export const primaryOrange: Story = {
  args: {
    color: 'primaryOrange',
    children: 'Sign Up',
  },
};

export const searchIcon: Story = {
  args: {
    color: 'searchIcon',
    // children: 'Default Button',
  },
};



// Showcase All Colors in One Story
export const AllColors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '20px' }}>
      <h3 style={{ color: 'white', marginBottom: '8px' }}>All Button Colors</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <Button color="primaryGreen">primaryGreen</Button>
        <Button color="primaryOrange">primaryOrange</Button>
        <Button color="searchIcon">searchIcon</Button>
      </div>
    </div>
  ),
};

// Showcase All States
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '20px' }}>
      <h3 style={{ color: 'white', marginBottom: '8px' }}>Button States</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <Button color="primary">Normal</Button>
        <Button color="primary" isLoading>Loading</Button>
        <Button color="primary" isDisabled>Disabled</Button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <Button color="secondary">Normal</Button>
        <Button color="secondary" isLoading>Loading</Button>
        <Button color="secondary" isDisabled>Disabled</Button>
      </div>
    </div>
  ),
};

// Showcase Sizes
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '20px' }}>
      <h3 style={{ color: 'white', marginBottom: '8px' }}>Button Sizes</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Button color="primary" size="sm">Small</Button>
        <Button color="primary" size="md">Medium</Button>
      </div>
    </div>
  ),
};



// Demo Page - Matches the layout from apps/rush88/src/app/page.tsx
export const DemoPage: Story = {
  render: () => (
    <div style={{ padding: '24px', maxWidth: '1200px' }}>
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: 'white' }}>
          HeroUI Custom Buttons
        </h3>
        
        {/* First row - All color variants */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Button color="primary">Primary (Hover for Snake!)</Button>
          <Button color="secondary">Secondary</Button>
          <Button color="default">Default</Button>
          <Button color="success">Success</Button>
          <Button color="pending">Pending</Button>
          <Button color="reject">Reject</Button>
          <Button color="gray">Gray</Button>
        </div>
        
        {/* Second row - States and sizes */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Button color="primary" isLoading>Loading...</Button>
          <Button color="secondary" isDisabled>Disabled</Button>
          <Button color="primary" size="sm">Small</Button>
          <Button color="primary" size="md">Medium</Button>
        </div>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
};
