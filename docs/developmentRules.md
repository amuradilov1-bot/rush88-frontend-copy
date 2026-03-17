# Frontend Development Rules

This document outlines the rules and best practices for frontend development in our Nx-based project. Following these guidelines ensures consistency, reusability, and maintainability across apps and libraries.

---

## 1. SVG Icons

- All SVG icons should be placed in the `icons` directory as a component.
- Export them via an `index.ts` file for easier imports.
- Props: Icon components should inherit from `React.ComponentProps<'svg'>` so that you don't need to define types like `{ className: string }` every time.

**Example structure:**

```
icons/
├─ CircleIcon.tsx
└─ index.ts
```

**index.ts example:**

```ts
export * from "./CircleIcon";
```

**Icon component example:**

```ts
import React from "react";

export const CircleIcon = (props: React.ComponentProps<"svg">) => {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
};
```

---

## 2. Base Components & Theme

- Use the **defined theme** for colors, font sizes, and other design tokens.
- Plain text values should **never** be used directly.
- Ensure components are **reusable**:
  - Props like `onChange`, `value`, etc., must be supported.
  - If mocking behavior, use `TODO:` comments to mark it in the code.

- Components in libraries (e.g., `libs/ui`) must be **brand‑agnostic** — they should consume tokens only and must not import app‑specific theme files directly.
- See section "Multi-brand Themable Design System" for how apps provide themes and how libs consume them.

---

## 3. Naming Conventions

- Use **camelCase** for variable and function names.
- **snake_case is forbidden**, except for values coming directly from the backend.

---

## 4. File Naming

- Use descriptive and consistent file names.
- Example for a button component:

```
Button.tsx           -> component
button.styles.ts     -> styles
```

---

## 5. Styling

- Use [`class-variance-authority`](https://github.com/joe-bell/cva) instead of CSS Modules.

### 5.1 Helper `cn()` for composing class names (summary)

- Always use `cn()` to build `className` strings. It combines `clsx` (conditional classes) with `tailwind-merge` (deduplicates/conflict‑resolves Tailwind utilities like `p-2` vs `p-4`).
- Predictable overrides: pass consumer `className` as the last argument to ensure it wins.
- Consistent across the repo: one helper instead of mixing `classnames`, `clsx`, or manual string concatenation.

#### Import

```ts
import { cn } from "@casino/ui";
```

#### Usage

- Accept `className` in components and append it last:

```tsx
export function Card({ className, ...props }: { className?: string }) {
  return <div className={cn("rounded-md border p-4", className)} {...props} />;
}
```

- With `cva` variants:

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@casino/ui";

const buttonVariants = cva("inline-flex items-center justify-center", {
  variants: {
    variant: { primary: "bg-primary text-fg", ghost: "bg-transparent" },
  },
  defaultVariants: { variant: "primary" },
});

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;
export function Button({ variant, className, ...props }: Props) {
  return (
    <button className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}
```

#### Anti-patterns

- Don’t concatenate strings manually (e.g., `"a " + (cond ? "b" : "")`).
- Don’t use `classnames` or raw `clsx` directly.
- Don’t place `className` before variant/base classes in `cn()`; it should be last.

---

## 6. Project Structure (Nx-based)

Treat the project as a set of separate apps and libraries, which can one day be reused to build a new casino.

**Example structure:**

```
Apps/
├─ Host                # Our main casino - home page + rewrites
├─ Remotes             # Apps which can be consumed by Host
│  ├─ Account
│  ├─ Wallet
│  ├─ Casino
│  └─ Sportsbook

Libs/
├─ Ui                  # UI components, inherit theme from apps
├─ Auth
├─ Notifications
├─ Api
│  ├─ Achievement
│  │  ├─ Domain        # TS types + interfaces
│  │  ├─ Impl-php
│  │  ├─ Impl-go       # Can extend PHP classes if no differences
│  │  └─ Facade        # Factory + public API for apps/libs
│  ├─ Auth
│  ├─ Bonuses
│  └─ Config
└─ … other libs
```

---

## 7. UI Library Theme

- UI libraries should **inherit the theme** from apps.
- Each app defines its own theme (design tokens) and exposes it to the UI layer via CSS variables on `:root` and/or a `ThemeProvider` (JS context when needed).
- UI components must rely exclusively on tokens (e.g., Tailwind token classes or CSS variables) and avoid hardcoded brand values and brand‑specific logic.
- Example: the casino app provides tokens by loading its `global.css` that defines CSS variables on `:root`, and maps Tailwind tokens to those variables.

---

## 8. Multi-brand Themable Design System

Goal: Support multiple brands where every app under `apps/` ships its own theme, while shared libraries remain brand‑agnostic and consume tokens only.

### 8.1 Principles

- One app = one theme. Each app in `apps/` defines its own design tokens (colors, radii, spacing, typography scales, shadows, etc.).
- Tokens, not values. Libraries (e.g., `libs/ui`) consume tokens; they must never hardcode brand values or import app themes directly.
- Delivery via CSS variables on `:root`. Apps expose tokens as CSS variables (optionally namespaced) and map Tailwind to those variables.
- Light/dark modes are provided via CSS (e.g., `@media (prefers-color-scheme: dark)`).

### 8.2 Minimal implementation

In each app (e.g., `apps/rush88`):

1. Define CSS variables for tokens in a global stylesheet (e.g., `src/app/global.css`):

```
:root {
  --color-primary: 255 0 0;
  --color-fg: 255 255 255;
  --radius-base: 8px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-fg: 240 240 240;
  }
}
```

2. Map Tailwind theme to CSS variables in the app’s `tailwind.config.js`:

```ts
// apps/<app>/tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        fg: "rgb(var(--color-fg) / <alpha-value>)",
      },
      borderRadius: {
        DEFAULT: "var(--radius-base)",
      },
    },
  },
};
```

In libraries (e.g., `libs/ui`):

- Use tokenized Tailwind classes (e.g., `bg-primary`, `text-fg`, `rounded`).
- Do not import any app’s CSS or theme files; rely on tokens provided by the host app.

Example usage inside a UI lib component:

```ts
export const Button = ({ children }) => {
  return (
    <button className="bg-primary text-fg rounded px-4 py-2">{children}</button>
  );
};
```

### 8.3 Naming & structure

- Prefer semantic token names (`primary`, `fg`, `accent`, `success`, `warning`, `error`) over raw color names.
- Keep theme files under the app (e.g., `apps/<brand>/src/theme/` or `global.css`).
- If a JS theme object is needed, expose it via a `ThemeProvider` at the app level (optional). Libs may read context for behavior, but rendering should still rely on CSS tokens.
  This approach ensures every app can look unique while all shared libraries stay reusable and brand‑agnostic.

---

## 9. Git Workflow

1. **No direct commits to `dev` or `main`**
   Always prepare a **merge request (MR)** for every change.

2. **Branch naming**
   Each JIRA ticket corresponds to **one GitLab branch**.
   Branch names must include the JIRA task key:
   - Feature: `feature/RUSH-142-login-form`
   - Bugfix: `bugfix/RUSH-21-login-fix`

3. **Merge request rules**
   - Include the **JIRA task key** in the MR title: `RUSH-142 Login form`
   - Add a **short description** explaining the changes for the reviewer.

4. **Squash merges**
   Use the **squash method** when merging to keep Git history clean.

5. **Draft MRs**
   If the code is **not ready for review**, mark the MR as `DRAFT`.

6. **Code review timing**
   Code reviews should happen **early** in the development process.
   Aim to merge MRs **within 48 hours** of opening.

7. **Review comments**
   Be thoughtful with code review comments. Remember, the reviewer **can be wrong too**.

8. **Commit timing**
   Commit **all changes at the end of your workday**.

---

## 10. TypeScript Guidelines

- **Prefer `type` over `interface`**
  While both are valid, we recommend using `type` for defining objects, unions, and function types for consistency:

```ts
// Preferred
type User = {
  id: number;
  name: string;
};

// Avoid
interface User {
  id: number;
  name: string;
}
```

**Note:** You can still use `interface` for extending existing types or library types if necessary.

---

## 11. General Rules

- Keep components **reusable and maintainable**.
- Use proper **props and types**.
- Mark temporary implementations with `TODO: ...`.
- Ensure **apps and libs remain decoupled** for maximum reusability.
- **Use ESLint + Prettier consistently across all apps/libs**.

---

## 12. E2E Testing — `data-testid` Attributes

- Add `data-testid` to **all interactive elements**: buttons, links, inputs, checkboxes, selects, toggles, modals, dropdowns, tabs.
- Add `data-testid` to **key structural/content elements** when they are assertion targets: form containers, error messages, loading states, notifications/toasts, page headings, navigation menus.
- **Naming convention**: `kebab-case`, descriptive, context-scoped.
  - Pattern: `[feature]-[element]` — e.g. `login-submit-button`, `wallet-balance-amount`, `deposit-modal`.
  - Avoid generic names like `button` or `container`.
- **Reusable components**: accept an optional `data-testid` prop and forward it to the root interactive element so callers can override it.
- **Do not** use `data-testid` as a CSS selector or rely on it for styling — its sole purpose is testing.
- `data-testid` attributes should **never be removed** without verifying no e2e test references them.

### Examples

**1. Basic interactive elements**

```tsx
// Button — data-testid passed directly (component spreads all HTML props)
<Button data-testid="deposit-submit-button">Deposit</Button>

// Link
<a href="/wallet" data-testid="wallet-nav-link">Wallet</a>

// Input — data-testid passed via restProps spread
<Input data-testid="deposit-amount-input" type="number" />
```

**2. Structural / assertion targets**

```tsx
<p data-testid="deposit-error-message" className="text-error">
  {errorMessage}
</p>

<div data-testid="deposit-modal">
  <Modal isVisible={open} onClose={setOpen}>...</Modal>
</div>
```

**3. Reusable component — forwarding `data-testid`**

```tsx
// Component definition
type SelectCardProps = {
  label: string;
  "data-testid"?: string;
};

function SelectCard({ label, "data-testid": testId }: SelectCardProps) {
  return (
    <button data-testid={testId} className="...">
      {label}
    </button>
  );
}

// Caller overrides the testid
<SelectCard label="Bitcoin" data-testid="crypto-bitcoin-card" />;
```

**4. Using in a Playwright e2e test**

```ts
// Locate by testid
await page.getByTestId("deposit-submit-button").click();
await expect(page.getByTestId("deposit-error-message")).toBeVisible();
await expect(page.getByTestId("deposit-modal")).toBeVisible();
```

---

> By following these rules, our frontend codebase will stay organized, scalable, and consistent across multiple applications.
