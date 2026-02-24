import { Text } from '@rush88/ui';

type BindModalTitleProps = {
  title: React.ReactNode;
  icon: React.ReactNode;
};

export const BindModalTitle = ({ title, icon }: BindModalTitleProps) => (
  <div className="text-side-menu-100 flex items-center gap-3">
    {icon}
    <Text variant="bodyLg" weight="semibold" className="text-white uppercase">
      {title}
    </Text>
  </div>
);
