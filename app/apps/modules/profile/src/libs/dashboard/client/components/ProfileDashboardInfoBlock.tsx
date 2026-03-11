import { Text } from '@rush88/ui';

type StatisticBlockProps = {
  title?: string;
  children?: React.ReactNode;
};

const ProfileDashboardInfoBlock = ({
  title,
  children,
}: StatisticBlockProps) => {
  return (
    <div className="mt-3 md:mt-4">
      {title && (
        <Text
          variant="bodySm"
          weight="semibold"
          className="md:text-body-xlg mb-2 text-white md:mb-3.5"
        >
          {title}
        </Text>
      )}
      <div className="flex flex-wrap gap-1 md:gap-6 lg:flex-nowrap">
        {children}
      </div>
    </div>
  );
};

export default ProfileDashboardInfoBlock;
