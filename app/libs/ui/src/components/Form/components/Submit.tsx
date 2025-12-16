import { Button, ButtonProps } from '../../Button';

type SubmitProps = ButtonProps;

export const Submit = ({
  children,
  type = 'submit',
  ...props
}: SubmitProps) => (
  <Button {...props} type={type}>
    {children}
  </Button>
);
