'use client';

import { Button } from '../../Button';
import { Reply, Casino } from '../../../icons';
import { cn } from '../../../utils';
import {
  author,
  avatar,
  errorSign,
  messageContainer,
  messageDate,
  messageText,
  replyButton,
  replySection,
  userName,
} from './message.styles';
import { SwipeReplyWrapper } from './SwipeReplyWrapper';

export type MessageVariant =
  | 'default'
  | 'user'
  | 'moderator'
  | 'reply'
  | 'error';

export type TMessage = {
  id: number;
  text: string;
  author: string;
  date: Date;
  variant: MessageVariant;
  avatarSrc?: string;
  moderatorName?: string;
};

export type MessageProps = {
  message: TMessage;
  variant: MessageVariant;
  onReply?: (value: TMessage) => void;
  isTarget?: boolean;
};

export const Message = ({
  variant,
  message,
  onReply,
  isTarget,
}: MessageProps) => {
  const isModerator = variant === 'moderator';

  const canReply =
    variant !== 'reply' && variant !== 'moderator' && variant !== 'user';

  const MessageBubble = () => {
    return (
      <div className={cn(messageContainer({ variant }))}>
        {!isModerator && (
          <div className={cn(avatar({ variant }))}>
            {message.avatarSrc ? (
              <img
                className="object-cover w-full h-full"
                src={message.avatarSrc}
                alt={message.author}
              />
            ) : (
              <Casino />
            )}
          </div>
        )}
        <div className="grow">
          <div className={cn(author({ variant }))}>
            <p className={cn(userName({ variant }))}>
              {isModerator ? message.moderatorName : message.author}:
            </p>
            <div className={cn(replySection({ variant }))}>
              <span className={cn(messageDate)}>
                {message.date.toLocaleString()}
              </span>
              {variant === 'error' ? (
                <div className={cn(errorSign)}>
                  <Reply />
                </div>
              ) : (
                canReply && (
                  <Button
                    onClick={() => (onReply ? onReply(message) : null)}
                    variant="tertiary"
                    className={cn(
                      replyButton,
                      isTarget &&
                        'text-white bg-disabled-180 pointer-events-none',
                    )}
                  >
                    <Reply />
                  </Button>
                )
              )}
            </div>
          </div>
          <p className={cn(messageText({ variant }))}>{message.text}</p>
        </div>
      </div>
    );
  };

  if (canReply) {
    return (
      <SwipeReplyWrapper onReply={() => (onReply ? onReply(message) : null)}>
        <MessageBubble />
      </SwipeReplyWrapper>
    );
  }

  return <MessageBubble />;
};
