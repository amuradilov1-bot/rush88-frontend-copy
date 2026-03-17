# @casino/ui

Shared UI component library powered by shadcn/ui components.

## Structure

- `src/components/ui` – raw shadcn components
- `src/lib` – Rush88 specific wrappers that re-use shadcn parts
- `src/utils` – shared helpers (e.g., `cn`)
- `src/styles` – tailwind base styles and CSS variables

## Usage

```tsx
import { Button } from '@casino/ui';

export function Example() {
  return <Button>Click me</Button>;
}
```

## Testing

Run `nx test ui` to execute the unit tests via Jest.
