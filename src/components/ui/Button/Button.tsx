import { ButtonProps } from './Button.types';
import { buttonVariants } from './buttonStyles';

const Button = ({
	children,
	variant = 'primary',
	size = 'md',
	onClick,
	className = '',
	disabled = false,
	isIcon = false,
	isRounded = false,
	fullWidth = false,
	...props
}: ButtonProps) => {
	const styles = buttonVariants({
		variant,
		size,
		disabled,
		isIcon,
		rounded: isRounded,
		className,
		fullWidth,
	});

	return (
		<button className={styles} onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	);
};

export default Button;
