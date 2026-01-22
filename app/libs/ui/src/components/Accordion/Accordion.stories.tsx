import type { Meta, StoryObj } from '@storybook/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './Accordion';
import { Popular } from '../../icons';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  args: {
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const DefaultAccordion: Story = {
  render: args => (
    <Accordion variant={args.variant} type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>Sign in/ Log in</AccordionTrigger>
        <AccordionContent>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias
          aliquid architecto autem blanditiis cupiditate, dolorem ex, explicabo
          fugiat harum iste minus, molestiae necessitatibus nesciunt quia
          sapiente temporibus unde voluptate voluptatem.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Terms and Conditions</AccordionTrigger>
        <AccordionContent>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias
          aliquid architecto autem blanditiis cupiditate, dolorem ex, explicabo
          fugiat harum iste minus, molestiae necessitatibus nesciunt quia
          sapiente temporibus unde voluptate voluptatem.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const DecoratedAccordion: Story = {
  render: args => (
    <Accordion
      variant={args.variant}
      type="single"
      className="flex flex-col gap-2"
      collapsible
    >
      <AccordionItem value="item-1">
        <AccordionTrigger>
          <span className="flex gap-3">
            <Popular className="text-primary-350" />
            Sign in/ Log in
          </span>
        </AccordionTrigger>
        <AccordionContent>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias
          aliquid architecto autem blanditiis cupiditate, dolorem ex, explicabo
          fugiat harum iste minus, molestiae necessitatibus nesciunt quia
          sapiente temporibus unde voluptate voluptatem.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>
          <span className="flex gap-3">
            <Popular className="text-primary-350" />
            Terms and Conditions
          </span>
        </AccordionTrigger>
        <AccordionContent>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias
          aliquid architecto autem blanditiis cupiditate, dolorem ex, explicabo
          fugiat harum iste minus, molestiae necessitatibus nesciunt quia
          sapiente temporibus unde voluptate voluptatem.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
