import { Button, SwiperArrowIcon } from '@rush88/ui';

type SwiperArrowProps = {
  onClick: () => void;
  back?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
};

const SwiperArrow = ({
  onClick,
  back,
  disabled,
  ariaLabel,
}: SwiperArrowProps) => {
  const hoverScheme =
    'hover:[&_.arrow-bg]:fill-tertiary-380 hover:[&_.main-arrow]:fill-disabled-50  hover:[&_.arrow-edge]:fill-tertiary-302';
  const disabledScheme =
    'disabled:[&_.arrow-bg]:fill-tertiary-755 disabled:[&_.main-arrow]:fill-tertiary-800 disabled:[&_.arrow-edge]:fill-tertiary-322';
  const activeScheme =
    'active:[&_.arrow-bg]:fill-tertiary-372 active:[&_.main-arrow]:fill-disabled-112  active:[&_.arrow-edge]:fill-tertiary-302';

  return (
    <Button
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
      variant="tertiary"
      className={`group h-7.5 w-7.5 rounded-md bg-transparent p-0 hover:bg-transparent active:bg-transparent ${activeScheme} ${disabledScheme} ${hoverScheme} ${back ? 'scale-x-[-1]' : ''}`}
    >
      <SwiperArrowIcon />
    </Button>
  );
};

export default SwiperArrow;
