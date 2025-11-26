import {
  Button as ShadcnButton,
  type ButtonProps as ShadcnButtonProps,
} from "@rush88/ui/components/ui/button"

export type ButtonProps = ShadcnButtonProps

export const Button = (props: ButtonProps) => {
  return <ShadcnButton {...props} />
}

Button.displayName = "Button"


