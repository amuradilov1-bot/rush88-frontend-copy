import ButtonComponent, { type ButtonProps as ButtonPropsType } from "../../components/ui/button/button"

export type ButtonProps = ButtonPropsType

export const Button = (props: ButtonProps) => {
  return <ButtonComponent {...props} />
}

Button.displayName = "Button"


