import { Button } from '@rush88/ui';

export default function Index() {
  return (
    <div className="flex flex-col">
      <Button variant="primary" size="sm">Hello</Button>
      <Button variant="secondary" size="md" fit>Hello2</Button>
      <Button variant="primary" size="lg">Hello3</Button>
    </div>
  );
}
