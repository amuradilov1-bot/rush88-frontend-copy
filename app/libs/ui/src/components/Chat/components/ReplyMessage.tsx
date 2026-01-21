import { Message, TMessage } from './Message';
import { Button } from '../../Button';
import { Reply, Close } from '../../../icons';
import {
  replyContainer,
  replyDecline,
  replyDecoration,
} from './message.styles';
import { cn } from '../../../utils';

export type ReplyMessageProps = {
  replyTo: TMessage;
  onDecline: () => void;
};

export const ReplyMessage = ({ replyTo, onDecline }: ReplyMessageProps) => {
  return (
    <div className={cn(replyContainer)}>
      <Button variant="tertiary" className={cn(replyDecoration)}>
        <Reply />
      </Button>
      <Message message={replyTo} variant="reply" />
      <Button
        onClick={onDecline}
        variant="tertiary"
        className={cn(replyDecline)}
      >
        <Close />
      </Button>
    </div>
  );
};
