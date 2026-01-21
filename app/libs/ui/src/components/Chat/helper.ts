import { TMessage } from './components';
import { Casino } from '../../icons';

export const EXAMPLE_MESSAGES: TMessage[] = [
  {
    id: 1,
    text: 'Hello world!',
    author: 'Rush88',
    date: new Date(),
    variant: 'default',
    avatarSrc:
      'https://upload.wikimedia.org/wikipedia/commons/3/3a/Style_-_Wouldn%27t_It_Be_Nice.png',
  },
  {
    id: 2,
    text: 'Hello world - 2!',
    author: 'Rush88',
    date: new Date(),
    variant: 'moderator',
    moderatorName: 'Samantha',
  },
  {
    id: 3,
    text: 'Hello world - 3!',
    author: 'Rush88',
    date: new Date(),
    variant: 'default',
    avatarSrc:
      'https://upload.wikimedia.org/wikipedia/commons/3/3a/Style_-_Wouldn%27t_It_Be_Nice.png',
  },
  {
    id: 4,
    text: " is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,",
    author: 'Rush88',
    date: new Date(),
    variant: 'default',
    avatarSrc:
      'https://upload.wikimedia.org/wikipedia/commons/3/3a/Style_-_Wouldn%27t_It_Be_Nice.png',
  },
  {
    id: 5,
    text: 'Hello world - 5!',
    author: 'Rush88',
    date: new Date(),
    variant: 'moderator',
    moderatorName: 'Nick',
  },
  {
    id: 6,
    text: 'My own message to chat',
    author: 'Player 1',
    date: new Date(),
    variant: 'user',
    avatarSrc:
      'https://upload.wikimedia.org/wikipedia/commons/3/3a/Style_-_Wouldn%27t_It_Be_Nice.png',
  },
  {
    id: 7,
    text: 'Hello world - 7!',
    author: 'Rush88',
    date: new Date(),
    variant: 'default',
  },
  {
    id: 8,
    text: 'Hello world - 7!',
    author: 'Rush88',
    date: new Date(),
    variant: 'error',
  },
  {
    id: 9,
    text: 'Hello world - 9!',
    author: 'Rush88',
    date: new Date(),
    variant: 'default',
  },
];

export const CHAT_RULES_EXAMPLE = [
  {
    id: 1,
    image: Casino,
    title: 'WASTELAND CHAT COD',
    text: 'Welcome to the last safe frequency in the ruins. This is where survivors share stories, wins, and wisdom. To keep the radio waves clean, follow these simple rules:',
  },
  {
    id: 2,
    image: Casino,
    title: '1. Respect the Tribe',
    text: "We're all here to play and survive together. Treat others how you'd want to be treated — no insults, bullying, or aggression. Keep the chat friendly, like a warm campfire in the cold.",
  },
  {
    id: 3,
    image: Casino,
    title: '2. No Spam or Noise',
    text: "Don't clog the frequency. Avoid:",
    sub: [
      'Repeating messages',
      'Posting promo codes or referral links',
      'Off-topic walls of text',
      'Excessive emojis or symbols',
      'Keep your signal clean and clear — everyone’s here to be heard.',
    ],
  },
  {
    id: 4,
    image: Casino,
    title: '3. No Trades, No Deals',
    text:
      'This isn’t the barter post.\n' +
      'Sharing bonus codes, selling accounts, or advertising anything is off-limits.\n' +
      'The chat is for conversation, not commerce.',
  },
  {
    id: 5,
    image: Casino,
    title: '4. Keep It Clean',
    text:
      'No offensive language, hate speech, or NSFW content.\n' +
      'We may live in a broken world, but our chat doesn’t have to be.',
  },
  {
    id: 6,
    image: Casino,
    title: '5. Play With Honor',
    text:
      'Everyone wins and loses — it’s the way of the reels.\n' +
      'No raging about game outcomes, accusing the system, or flooding the chat with complaints. Respect the game, and respect each other’s journey.\n',
  },
  {
    id: 7,
    image: Casino,
    title: '6. Moderators = Peacekeepers',
    text:
      'If a mod steps in, listen up.\n' +
      'They’re here to keep the chat fair and safe.\n' +
      'Ignoring them or pushing limits could lead to silence — or exile.\n',
  },
  {
    id: 8,
    image: Casino,
    title: '7. Stay on Signal',
    text:
      'Keep the convo casino-related:\n' +
      'Wins, tips, games, tournaments — go for it.\n' +
      'Avoid politics, personal drama, or off-topic rants. There’s a time and place... and this ain’t it.\n',
  },
  {
    id: 9,
    image: Casino,
    title: '8. Think Before You Transmit',
    text:
      'Once you hit send, your words fly across the Wasteland.\n' +
      'Make them count — help build a space where survivors want to stay.\n',
  },
  {
    id: 10,
    image: Casino,
    title: 'Break the Code = Temporary Silence.',
    text: 'Respect the frequency, and we’ll all thrive together.',
  },
];
