'use client';

import { InputProps, Input } from './Input';
import { useState } from 'react';
import { PasswordHiddenIcon, PasswordVisibleIcon } from '../../../icons';

type PasswordProps = Omit<InputProps, 'type'>;

export const Password = (props: PasswordProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const displayedType = showPassword ? 'text' : 'password';

  const ShowPasswordButtonIcon = showPassword
    ? PasswordHiddenIcon
    : PasswordVisibleIcon;

  const displayedSuffix = (
    <button
      type="button"
      className={
        'absolute top-[50%] right-4 h-5 w-5 -translate-y-[50%] disabled:pointer-events-none'
      }
      disabled={props.disabled}
      aria-disabled={props.disabled}
      onClick={() => {
        setShowPassword(prev => !prev);
      }}
    >
      <ShowPasswordButtonIcon className="text-tertiary-100 h-5 w-5" />
    </button>
  );

  return (
    <Input
      type={displayedType}
      suffixElement={displayedSuffix}
      {...props}
    />
  );
};
