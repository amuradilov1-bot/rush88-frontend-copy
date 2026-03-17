import { Separator, Text } from '@casino/ui';

export const CurrencyGroup = ({
  label,
  withSeparator,
  children,
}: {
  label: string;
  withSeparator?: boolean;
  children: React.ReactNode;
}) => (
  <section className="space-y-2">
    <div className="flex items-center gap-4">
      <Text variant="bodyMd" className="text-brand-text-100 font-medium">
        {label}
      </Text>
      {withSeparator && <Separator className="flex-1" />}
    </div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-2 max-[440px]:grid-cols-1 lg:grid-cols-4 lg:gap-4">
      {children}
    </div>
  </section>
);
