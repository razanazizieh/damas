import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from 'react';
import { useLanguage } from '../context/LanguageContext';
import { shouldHandleClientNav } from '../lib/routing';
import { getEditorialLinkClass } from '../lib/typography';

type CommonProps = {
  children: ReactNode;
  tone?: 'ink' | 'ivory';
  href?: string;
  onNavigate?: () => void;
};

type EditorialButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps>;

export function EditorialButton({
  children,
  tone = 'ink',
  className = '',
  type = 'button',
  href,
  onClick,
  onNavigate,
  ...props
}: EditorialButtonProps) {
  const { isRtl } = useLanguage();
  const baseClasses = `${getEditorialLinkClass(isRtl, tone)} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        onClick={(e: MouseEvent<HTMLAnchorElement>) => {
          onClick?.(e as unknown as MouseEvent<HTMLButtonElement>);
          if (onNavigate && shouldHandleClientNav(e)) {
            e.preventDefault();
            onNavigate();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === ' ' && onNavigate) {
            e.preventDefault();
            onNavigate();
          }
        }}
        className={baseClasses}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick as ButtonHTMLAttributes<HTMLButtonElement>['onClick']}
      className={baseClasses}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
