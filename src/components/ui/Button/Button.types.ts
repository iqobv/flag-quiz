import { type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
	children: ReactNode;
	variant?: ButtonVariant;
	size?: ButtonSize;
	onClick?: () => void;
	className?: string;
	disabled?: boolean;
	isIcon?: boolean;
	isRounded?: boolean;
	fullWidth?: boolean;
}
