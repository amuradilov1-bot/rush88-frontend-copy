import { Text } from '@casino/ui';

export const CurrencySection = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <section className="bg-tertiary-900 space-y-2 rounded-md px-4 py-3 sm:space-y-4 sm:p-4 sm:pt-8">
    <div>
      <Text
        variant="heading6xl"
        className="sm:text-body-lg text-body-sm font-semibold text-white"
      >
        {title}
      </Text>
      {description && (
        <Text variant="bodySm" className="text-secondary">
          {description}
        </Text>
      )}
    </div>
    <div className="flex flex-col gap-2.5 sm:gap-4">{children}</div>
  </section>
);
