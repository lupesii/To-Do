import { cva, type VariantProps } from "cva";
import SpinnerIcon from "../assets/icons/spinner.svg?react";
import Icon from "./icon";
import Text from "./text";

export const buttonVariants = cva(
	"flex items-center justify-center transition cursor-pointer group rounded-lg gap-2:",
	{
		variants: {
			variant: {
				primary: "bg-gray-200 hover:bg-pink-light",
			},
			size: {
				md: "h-14 px-5 py-4",
			},
			disabled: {
				true: "opacity-50 pointer-events-none",
			},
			handling: {
				true: "pointer-events-none",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "md",
			disabled: false,
			handling: false,
		},
	},
);

export const buttonIconVariants = cva("transition", {
	variants: {
		variant: {
			primary: "fill-pink-base",
		},
		size: {
			md: "w-5 h-5",
		},
	},
	defaultVariants: {
		variant: "primary",
		size: "md",
	},
});

export const buttonTextVariants = cva("", {
	variants: {
		variant: {
			primary: "text-gray-400",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});

interface ButtonProps
	extends Omit<React.ComponentProps<"button">, "disabled" | "size">,
		VariantProps<typeof buttonVariants> {
	icon?: React.ComponentProps<typeof Icon>["svg"];
	handling?: boolean;
}

export default function Button({
	variant,
	size,
	disabled,
	className,
	children,
	handling,
	icon: IconComponent,
	...props
}: ButtonProps) {
	return (
		<button
			className={buttonVariants({ variant, size, disabled, className })}
			{...props}
		>
			{IconComponent && (
				<Icon
					svg={handling ? SpinnerIcon : IconComponent}
					animate={handling}
					className={buttonIconVariants({ variant, size })}
				/>
			)}
			<Text className={buttonTextVariants({ variant })}>{children}</Text>
		</button>
	);
}
