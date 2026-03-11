import { cva, type VariantProps } from "cva";
import React from "react";

export const textVariants = cva("font-sans", {
	variants: {
		variant: {
			"body-sm-bold": "text-sm font-semibold leading-5",
			"body-md": "text-base font-normal leading-6",
			"body-md-bold": "text-base font-semibold leading-6",
		},
		color: {
			default: "text-gray-400",
			muted: "text-gray-300",
		},

	},
	defaultVariants: {
		variant: "body-md",
		color: "default",

	},
});

interface TextProps extends VariantProps<typeof textVariants> {
	as?: keyof React.JSX.IntrinsicElements;
	className?: string;
	children: React.ReactNode;
}
export default function Text({
	as = "span",
	className,
	children,
	variant,
	color,
	...props
}: TextProps) {
	return React.createElement(
		as,
		{
			className: textVariants({ variant, color, className }),
			...props,
		},
		children,
	);
}
