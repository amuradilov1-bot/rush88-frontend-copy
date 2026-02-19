import { TokenProvider } from '../../tokenProvider';
import { FetchOptions } from './FetchOptions';

export type AuthFetchOptions = FetchOptions & {
  tokenProvider?: TokenProvider;
  isServer?: boolean;
};
