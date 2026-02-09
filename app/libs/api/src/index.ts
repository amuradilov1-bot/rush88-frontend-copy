export { fetchWrapper } from './lib/fetchWrapper';
export { ApiError, UNKNOWN_ERROR } from './lib/errors';
export type { ApiErrorResponse } from './lib/errors';
export {
  sendOtp,
  loginWithOtp,
  verifyOtp,
  register,
  loginWithPassword,
  OtpSendType,
} from './lib/queries/auth';
export * from './lib/queries/auth';
