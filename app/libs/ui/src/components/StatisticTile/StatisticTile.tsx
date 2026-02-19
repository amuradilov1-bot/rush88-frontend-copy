import { clsx } from 'clsx';

type StatisticTileProps = {
  title?: string;
  description?: string | number;
  icon?: React.ReactNode;
  rightPart?: React.ReactNode;
  highlighted?: boolean;
  descriptionClassName?: string;
  children?: React.ReactNode;
  className?: string;
};

export const StatisticTile = ({
  children,
  title,
  description,
  highlighted,
  icon,
  descriptionClassName,
  rightPart,
  className,
}: StatisticTileProps) => {
  return (
    <div
      className={clsx(
        'bg-tertiary-700 flex min-h-15 flex-1 flex-row items-center justify-between rounded-md px-2 py-3 md:min-h-auto md:rounded-lg md:px-5 md:py-4',
        { 'bg-gradient-form-150': highlighted },
        className,
      )}
    >
      {children ? (
        children
      ) : (
        <>
          <div className="text-body-xs flex flex-row items-center gap-2 text-white md:gap-4">
            {icon && icon}
            <div className="text-body-xs md:text-body-md flex flex-col gap-1.5 font-semibold text-white">
              {title && <p className="text-white/67 md:text-white">{title}</p>}
              {description && (
                <p className={descriptionClassName}>{description}</p>
              )}
            </div>
          </div>
          {rightPart && rightPart}
        </>
      )}
    </div>
  );
};
