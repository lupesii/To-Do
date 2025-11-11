import { cva, type VariantProps } from "cva";
import React from "react";

export const textVariants = cva("font-sans text-gray-400", {
	variants: {
		variant: {
			"body-sm-bold": "text-sm font-semibold leading-5",
			"body-md": "text-base font-normal leading-6",
			"body-md-bold": "text-base font-semibold leading-6",
		},
	},
	defaultVariants: {
		variant: "body-md",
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
	...props
}: TextProps) {
	return React.createElement(
		as,
		{
			className: textVariants({ variant, className }),
			...props,
		},
		children,
	);
}
