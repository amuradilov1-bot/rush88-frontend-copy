import { Button } from '@rush88/ui';
import { Search } from '@rush88/ui/icons';

export default function Index() {
  return (
    <div className="flex flex-col w-80 border border-dashed border-gray-300 p-3 grid gap-2">
      <Button variant="primary" size="sm">
        {' '}
        Primary Button
      </Button>
      <Button variant="secondary" size="md" fit>
        Secondary Button
      </Button>
      <Button variant="disabled" size="lg">
        Disabled Button
      </Button>
      <Button variant="tertiary" size="lg" fit>
        <Search />
      </Button>
    </div>
  );
}
