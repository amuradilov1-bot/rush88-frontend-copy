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
        <p className="text-body-sm md:text-body-lg mb-2 font-semibold text-white md:mb-3.5">
          {title}
        </p>
      )}
      <div className="flex flex-wrap gap-1 md:gap-6 lg:flex-nowrap">
        {children}
      </div>
    </div>
  );
};

export default ProfileDashboardInfoBlock;
