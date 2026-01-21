import { cva } from 'class-variance-authority';

export const messageContainer = cva(
  'px-2.5 py-1.5 rounded-sm w-full flex bg-tertiary-450 items-start',
  {
    variants: {
      variant: {
        default: '',
        user: 'bg-tertiary-430',
        moderator: 'bg-primary-1300',
        reply: 'bg-tertiary-420',
        error: 'border-1 border-secondary-700/60',
        advertisement: '',
      },
    },
  },
);

export const avatar = cva(
  'w-9.5 h-9.5 rounded-full flex items-center justify-center overflow-hidden border-2 border-tertiary-330 shrink-0 mr-4',
  {
    variants: {
      variant: {
        default: '',
        user: '',
        moderator: '',
        reply: 'w-6 h-6 border-0 mr-2.5',
        error: '',
        advertisement: '',
      },
    },
  },
);

export const author = cva('flex items-center justify-between', {
  variants: {
    variant: {
      default: '',
      user: '',
      moderator: 'justify-end',
      reply: 'justify-start mb-2',
      error: '',
      advertisement: '',
    },
  },
});

export const userName = cva('font-bold text-white text-body-sm mr-2', {
  variants: {
    variant: {
      default: '',
      user: '',
      moderator: 'text-progress-bar-primary-100',
      reply: 'text-body-xs',
      error: '',
      advertisement: '',
    },
  },
});

export const replySection = cva('flex items-center grow-1 justify-end', {
  variants: {
    variant: {
      default: '',
      user: '',
      moderator: 'justify-start',
      reply: 'justify-start',
      error: '',
      advertisement: '',
    },
  },
});

export const replyButton =
  'p-0.5 bg-tertiary-380 sm:top-6 sm:right-6 -top-8 right-0 w-4 h-4 ml-1.5 text-tertiary-100';

export const errorSign =
  'p-0.5 text-danger-400 rounded-sm bg-secondary-800/50 sm:top-6 sm:right-6 -top-8 right-0 w-5 h-5 ml-1.5 border-1 border-secondary-450/60';

export const messageDate = 'text-tertiary-100 text-body-xs';

export const messageText = cva('text-white/67 text-body-sm', {
  variants: {
    variant: {
      default: '',
      user: '',
      moderator: '',
      reply: 'line-clamp-1',
      error: '',
      advertisement: '',
    },
  },
});

export const replyContainer = 'flex items-center gap-2';

export const replyDecoration =
  'w-5.5 h-5.5 p-1 bg-tertiary-380 text-tertiary-310 pointer-events-none';
export const replyDecline = 'w-5.5 h-5.5 p-2 bg-tertiary-380';

export const emojisButton =
  'p-0 bg-transparent hover:bg-transparent active:bg-transparent';
