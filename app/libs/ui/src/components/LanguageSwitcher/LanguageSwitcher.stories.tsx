import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { LanguageSwitcher, LanguageSwitcherProps } from './LanguageSwitcher';

const meta: Meta<typeof LanguageSwitcher> = {
  title: 'Components/LanguageSwitcher',
  component: LanguageSwitcher,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'The currently selected language code',
    },
    onChange: {
      action: 'language changed',
      description: 'Callback when language is selected',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the component',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the component is Disabled',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when no language is selected',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive story with controlled state
const LanguageSwitcherWithState = (
  args: Partial<LanguageSwitcherProps> & {
    onChange?: (languageCode: string) => void;
  },
) => {
  const [selectedLanguage, setSelectedLanguage] = useState(args.value || 'en');

  return (
    <div className="w-64 bg-[linear-gradient(180deg,#114D46_0%,#111830_52.37%)]">
      <LanguageSwitcher
        {...args}
        value={selectedLanguage}
        onChange={languageCode => {
          setSelectedLanguage(languageCode);
          args.onChange?.(languageCode);
        }}
      />
    </div>
  );
};

export const Default: Story = {
  args: {
    value: 'en',
    size: 'sm',
    placeholder: 'Select language',
    className: 'test',
  },
  render: LanguageSwitcherWithState,
};
