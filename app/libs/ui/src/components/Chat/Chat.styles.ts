import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const chatContainerVariants = cva(
  'bg-tertiary-700 relative overflow-hidden',
);

export const messagesContainerVariants = cva(
  clsx(
    'py-2 px-3 gap-2 flex flex-col relative',
    'before:content-[""] before:pointer-events-none before:h-7',
    'before:bg-gradient-backdrop before:absolute before:bottom-0',
    'before:left-0 before:w-full before:z-1',
  ),
);

export const newMessageContainerVariants = cva('bg-tertiary-450 px-3 py-2');

export const chatContainer = chatContainerVariants();
export const messagesContainer = messagesContainerVariants();
export const newMessageContainer = newMessageContainerVariants();
