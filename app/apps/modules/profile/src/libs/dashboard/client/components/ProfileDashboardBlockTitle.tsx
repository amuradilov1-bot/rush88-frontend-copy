type ProfileDashboardBlockTitleProps = {
  icon?: React.ReactNode;
  text?: string;
};

const ProfileDashboardBlockTitle = ({
  icon,
  text,
}: ProfileDashboardBlockTitleProps) => {
  return (
    <p className="md:text-body-xlg mb-2 flex items-center text-sm leading-none font-semibold md:mb-3.5">
      {icon && (
        <span className="text-side-menu-150 mr-1 h-4 w-4 md:mr-2 md:h-6 md:w-6">
          {icon}
        </span>
      )}
      {text && <span className="text-white">{text}</span>}
    </p>
  );
};

export default ProfileDashboardBlockTitle;
