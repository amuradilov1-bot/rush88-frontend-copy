export class AuthenticationError extends Error {
  constructor(message = 'Authentication failed') {
    // TODO: Log the error to an external service like Sentry
    super(message);
    this.name = 'AuthenticationError';
  }
}

export const isAuthenticationError = (
  error: unknown,
): error is AuthenticationError => {
  return error instanceof AuthenticationError;
};
