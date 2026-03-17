import { Text } from '@casino/ui';

type InfoModalTitleProps = {
  title: React.ReactNode;
  icon: React.ReactNode;
};

export const InfoModalTitle = ({ title, icon }: InfoModalTitleProps) => (
  <div className="text-side-menu-100 flex items-center gap-3">
    {icon}
    <Text variant="bodyLg" weight="semibold" className="text-white uppercase">
      {title}
    </Text>
  </div>
);
