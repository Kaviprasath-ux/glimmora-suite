import { Icon, IconName } from './Icon';
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  leftIcon,
  rightIcon,
  error,
  className = '',
  ...props
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-heading-secondary mb-2">
        {label}
      </label>
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon name={leftIcon} size="sm" className="text-icon-quinary" />
          </div>
        )}
        <input
          className={`
            w-full rounded-lg border border-border-primary bg-background-primary
            ${leftIcon ? 'pl-10' : 'pl-4'} ${rightIcon ? 'pr-10' : 'pr-4'}
            py-3 text-body placeholder:text-placeholder
            focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-500
            disabled:bg-background-secondary disabled:text-disabled
            ${error ? 'border-error-500' : ''}
            ${className}
          `}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon name={rightIcon} size="sm" className="text-icon-quinary" />
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-error-primary">{error}</p>}
    </div>
  );
};
