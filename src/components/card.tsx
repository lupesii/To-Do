import { cva, type VariantProps } from "cva";
import type React from "react";
import { createElement } from "react";

export const cardVariants = cva(
	"rounded-lg border border-gray-200 bg-white shadow-sm",
	{
		variants: {
			size: {
				none: "",
				md: "p-5",
			},
		},
		defaultVariants: {
			size: "none",
		},
	},
);

interface cardProps
	extends VariantProps<typeof cardVariants>,
		React.ComponentProps<"div"> {
	as?: keyof React.JSX.IntrinsicElements;
}

export default function Card({
	as = "div",
	size,
	className,
	children,
	...props
}: cardProps) {
	return createElement(
		as,
		{
			className: cardVariants({ size, className }),
			...props,
		},
		children,
	);
}
