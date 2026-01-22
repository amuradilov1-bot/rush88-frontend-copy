'use client';

import {
  TMessage,
  Message,
  ReplyMessage,
  PlayersOnline,
  ChatRulesList,
} from './components';
import { Input } from '../Input';
import { useRef, useState } from 'react';
import { Button } from '../Button';
import { cn } from '../../utils';
import { z } from 'zod';
import EmojiPicker, { EmojiClickData, Theme } from 'emoji-picker-react';
import {
  chatContainer,
  messagesContainer,
  newMessageContainer,
} from './Chat.styles';
import { InfiniteList } from '../../components';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { emojisButton } from './components/message.styles';
import { Casino } from '../../icons';
import { useOnClickOutside } from '../../utils/hooks';

export type ChatProps = {
  totalMessagesAmount: number;
  messages: TMessage[];
  fetchNextPage?: () => Promise<unknown>;
  isNextPageFetching?: boolean;
  maxMessageLength: number;
};

export const Chat = ({
  totalMessagesAmount,
  messages,
  fetchNextPage,
  isNextPageFetching,
  maxMessageLength,
}: ChatProps) => {
  const { t } = useTranslation('common');
  const emojiModalRef = useRef<HTMLDivElement>(null);
  const [replyTo, setReplyTo] = useState<TMessage | null>();
  const [isRulesVisible, setIsRulesVisible] = useState<boolean>(false);
  const [isEmojisVisible, setIsEmojisVisible] = useState<boolean>(false);
  useOnClickOutside(
    emojiModalRef,
    () => setIsEmojisVisible(false),
    isEmojisVisible,
  );

  const chatMessageSchema = z.object({
    message: z
      .string()
      .trim()
      .min(1, "Message can't be empty.")
      .max(
        maxMessageLength,
        `Message can't be longer than ${maxMessageLength} characters.`,
      ),
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(chatMessageSchema),
    defaultValues: {
      message: '',
    },
  });

  const onSubmit = (data: { message: string }) => {
    console.log(data.message);
    reset();
  };

  const messageValue = watch('message');

  const addEmoji = (emoji: EmojiClickData) => {
    setValue('message', messageValue + emoji.emoji);
  };

  return (
    <div className={cn(chatContainer)}>
      <ChatRulesList
        isActive={isRulesVisible}
        onClose={() => setIsRulesVisible(false)}
      />
      <div className={cn(messagesContainer)}>
        <InfiniteList
          totalCount={totalMessagesAmount}
          isFetchingNextPage={isNextPageFetching}
          fetchNextPage={fetchNextPage}
          overscan={5}
          containerClassName="thin-green-scrollbar max-h-[500px] overflow-y-auto"
          itemClassName="py-1 pr-2"
        >
          {virtualItem => {
            const msg = messages[virtualItem.index];
            if (!msg) return null;

            return (
              <Message
                message={msg}
                key={msg.id}
                variant={msg.variant}
                onReply={setReplyTo}
                isTarget={msg.id === replyTo?.id}
              />
            );
          }}
        </InfiniteList>
      </div>
      <div className={cn(newMessageContainer)}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          {replyTo && (
            <ReplyMessage
              replyTo={replyTo}
              onDecline={() => setReplyTo(null)}
            />
          )}
          <p className="text-tertiary-100 text-body-xs flex justify-between text-right">
            {errors.message && (
              <span className="text-red-500">{errors.message.message}</span>
            )}
            <span className="ml-auto">
              {messageValue.length}/{maxMessageLength}
            </span>
          </p>
          <div className="relative">
            <Input.Text
              {...register('message')}
              className="mr-5 w-full font-normal"
              placeholder={t('chat.typeMessage')}
            />
            <div className="absolute top-2.5 right-2.5">
              {isEmojisVisible && (
                <div
                  className="absolute right-0 bottom-full z-1"
                  ref={emojiModalRef}
                >
                  <EmojiPicker onEmojiClick={addEmoji} theme={Theme.DARK} />
                </div>
              )}
              <Button
                type="button"
                className={cn(emojisButton)}
                onClick={() => setIsEmojisVisible(!isEmojisVisible)}
              >
                <Casino />
              </Button>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <Button
              type="button"
              onClick={() => setIsRulesVisible(true)}
              variant="primary"
              className="text-progress-bar-primary-100 bg-transparent p-0 text-sm font-bold hover:bg-transparent hover:opacity-70"
            >
              {t('chat.rules')}
            </Button>
            <div className="flex items-center gap-3">
              <PlayersOnline amount={162026} />
              <Button
                type="submit"
                variant="primary"
                className="px-4.5 py-2.5 text-sm font-bold"
              >
                {t('chat.send')}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
