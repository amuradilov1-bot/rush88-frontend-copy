# Error Handling

## Adding New Error Codes

1. **Add the code constant** to `API_ERROR_CODES` in `libs/api/src/lib/errors/codes.ts` (if used by the fetch layer)
2. **Add English translation** to `libs/error-handling/src/lib/locales/en/errors.json` under `errors.{CODE}`
3. **Add Dutch translation** to `libs/error-handling/src/lib/locales/nl/errors.json` under `errors.{CODE}`
4. **Throw from API layer** — the `fetchWrapper` or domain-specific code should throw `new ApiError(message, code, status, response)`
5. No additional wiring needed — `getErrorMessage` automatically resolves any `ApiError.code` to its `errors.{code}` translation key

## Overview

Error handling is split across two packages:

- **`@casino/api`** — defines error classes (`ApiError`, `AuthenticationError`), type guards, and error code constants
- **`@casino/error-handling`** — provides i18n-based translation utilities, React hooks, and locale bundles for presenting errors to users

## Architecture

```
API response (non-2xx)
  → fetchWrapper throws ApiError(message, code, status, response)
    → catch in component/hook
      → getErrorMessage(error, t) translates code to user-facing string
        → onError callback displays message in UI (toast, form error, etc.)
```

## Error Classes

### `ApiError`

Extends `Error`. Thrown by the fetch layer when the API returns a non-success response.

```ts
class ApiError extends Error {
  code: string; // machine-readable error code (e.g. "AUTH_FAILED")
  status: number; // HTTP status code
  response?: ApiErrorResponse; // raw response body
}
```

`ApiErrorResponse` shape:

```ts
type ApiErrorResponse = {
  message?: string;
  type?: string;
  code?: string;
  debug?: ApiErrorDebug; // exception, file, line, trace (dev only)
};
```

### `AuthenticationError`

Extends `Error`. Thrown when authentication fails at the token/session level (e.g. refresh token expired).

```ts
class AuthenticationError extends Error {
  // default message: "Authentication failed"
}
```

### Type Guards

```ts
isApiError(error: unknown): error is ApiError
isAuthenticationError(error: unknown): error is AuthenticationError
```

### `API_ERROR_CODES`

Constants for error codes used internally by the fetch layer:

```ts
const API_ERROR_CODES = {
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
  REQUEST_TIMEOUT: "REQUEST_TIMEOUT",
  REQUEST_ABORTED: "REQUEST_ABORTED",
  REFRESH_ACCESS_TOKEN: "REFRESH_ACCESS_TOKEN",
} as const;
```

## Translation Layer

### `getErrorMessage(error, t, interpolation?)`

Core utility that converts an error into a translated user-facing string.

```ts
getErrorMessage(error: unknown, t: TFunction, interpolation?: Record<string, string>): string
```

**Behavior:**

1. If `error` is an `ApiError` → looks up `errors.{error.code}` via `t()`, falls back to `errors.UNKNOWN_ERROR`
2. Otherwise → returns `errors.UNKNOWN_ERROR`

Interpolation values are passed through to i18next (e.g. `{{ contact }}` in translation strings).

## React Hooks

### `useErrorHandler({ t, onError, interpolation })`

Returns `{ handleError }` — a stable callback that translates an error and forwards the message to `onError`.

```ts
type ErrorHandlerOptions = {
  t: TFunction;
  onError?: (translatedMessage: string, originalError: unknown) => void;
  interpolation?: Record<string, string>;
};

const { handleError } = useErrorHandler({ t, onError, interpolation });

// In a catch block:
handleError(error); // translates + calls onError(message, error)
```

## Locales

The package exports locale bundles and a namespace constant:

```ts
import { errorsEn, errorsNl, ERROR_NAMESPACE } from "@casino/error-handling";
```

### Registering with i18next

Two things are required for `t('errors.AUTH_FAILED')` to resolve correctly:

1. **`fallbackNS`** — include `ERROR_NAMESPACE` so i18next automatically searches it when the key isn't in the default namespace
2. **`addResourceBundle`** — load the locale bundles after init

```ts
import { errorsEn, errorsNl, ERROR_NAMESPACE } from "@casino/error-handling";

// in i18n init config
fallbackNS: ([defaultNS, ERROR_NAMESPACE],
  // after init
  i18nInstance.addResourceBundle("en", ERROR_NAMESPACE, errorsEn, true, true));
i18nInstance.addResourceBundle("nl", ERROR_NAMESPACE, errorsNl, true, true);
```

> **Why `fallbackNS`?** Without it, `t('errors.E_SOMETHING_WENT_WRONG')` returns the raw key string because i18next only searches the current namespace. Adding `ERROR_NAMESPACE` to `fallbackNS` tells i18next to also look there when a key is missing from the default namespace.

### Some Error Codes

| Code                     | English                                               |
| ------------------------ | ----------------------------------------------------- |
| `VALIDATION_ERROR`       | The {{contact}} has already been taken                |
| `AUTH_REGISTER`          | You cannot register with this {{contact}}             |
| `AUTH_FAILED`            | Invalid credentials                                   |
| `USER_BLOCKED`           | User is blocked                                       |
| `2FA_REQUIRED`           | Two-factor authentication is required                 |
| `TOKEN_INVALID`          | The provided token is invalid or has expired          |
| `2FA_INVALID`            | The two-factor authentication code is invalid         |
| `TOKEN_EXPIRED`          | The provided token has expired                        |
| `UNKNOWN_ERROR`          | An unexpected error occurred. Please try again later. |
| `TOO_MANY_REQUESTS`      | Too many requests. Please try again later.            |
| `CODE_INVALID`           | Invalid verification code                             |
| `CODE_EXPIRED`           | Verification code has expired                         |
| `NO_PHONE`               | No phone number associated with this account          |
| `E_SOMETHING_WENT_WRONG` | Something went wrong. Please try again later.         |
| `CredentialsSignin`      | Sign in failed. Check your credentials.               |
| `ALREADY_VERIFIED`       | Already verified                                      |
| `invalid_grant`          | Sign in failed. Check your credentials.               |
| `REQUEST_TIMEOUT`        | The request timed out. Please try again.              |
| `REQUEST_ABORTED`        | The request was aborted. Please try again.            |

## Usage Examples

### Direct `getErrorMessage` in a component

```ts
import { getErrorMessage } from "@casino/error-handling";
import { useTranslation } from "react-i18next";

const { t } = useTranslation();

try {
  await submitForm(data);
} catch (error) {
  const message = getErrorMessage(error, t);
  toast.error(message);
}
```

### `useErrorHandler` in a custom hook

```ts
import { useErrorHandler } from "@casino/error-handling";

const { handleError } = useErrorHandler({
  t,
  onError: (message) => toast.error(message),
});

const mutation = useMutation({
  mutationFn: submitForm,
  onError: handleError,
});
```

### Domain wrapper pattern (`useAuthErrorHandler`)

Wrap `useErrorHandler` with domain-specific logic (interpolation, error display strategy):

```ts
export const useAuthErrorHandler = (
  loginMethod: AuthLoginMethod,
  t: TFunction,
  form: UseFormReturn<AuthSchema>,
  setFlowState: (state: AuthFlowState) => void,
): AuthErrorHandler => {
  const onError = useCallback(
    (translatedMessage: string) => {
      setFlowState(AuthFlowState.form);
      const fieldName = getContactFieldName(loginMethod);
      form.setError(fieldName, { type: "manual", message: translatedMessage });
    },
    [form, loginMethod, setFlowState],
  );

  const interpolation = useMemo(
    () => ({ contact: t(getContactLabelKey(loginMethod)) }),
    [loginMethod, t],
  );

  const { handleError } = useErrorHandler({ t, onError, interpolation });

  return { onApiError: handleError };
};
```
