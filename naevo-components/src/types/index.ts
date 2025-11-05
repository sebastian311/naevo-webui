/**
 * Common type definitions for Naevo components
 */

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
export type Status = 'success' | 'warning' | 'error' | 'info';
export type Position = 'top' | 'right' | 'bottom' | 'left';
export type Alignment = 'start' | 'center' | 'end';
export type Theme = 'light' | 'dark';

export interface NaevoComponent {
  disabled?: boolean;
  size?: Size;
}

export interface InteractiveComponent extends NaevoComponent {
  onClick?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

export interface FormComponent extends InteractiveComponent {
  name?: string;
  value?: any;
  required?: boolean;
  readonly?: boolean;
}
