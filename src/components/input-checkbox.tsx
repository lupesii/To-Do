import { cva, type VariantProps } from "cva";
import CheckIcon from "../assets/icons/check.svg?react";
import Icon from "./icon";
import Skeleton from "./skeleton";

export const inputCheckboxWrapperVariants = cva(
	`
	inline-flex items-center justify-center relative group
	`,
);

export const inputCheckboxVariants = cva(
	`
	appearance-none peer flex items-center justify-center cursor-pointer
	transition overflow-hidden

	`,
	{
		variants: {
			variant: {
				none: "",
				default: `
					border-2 border-solid bg-transparent
					border-green-base hover:border-green-dark hover:bg-green-dark/20 
					checked:border-green-base checked:bg-green-base hover:checked:border-green-dark hover:checked:bg-green-dark
				`,
			},
			size: {
				md: "w-5 h-5 rounded-sm",
			},
			disabled: {
				true: "pointer-events-none",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "md",
			disabled: true,
		},
	},
);

export const inputCheckboxIconVariants = cva(
	`
	absolute top-1/2 left-1/2 -translate-1/2 
	hidden peer-checked:block fill-white
	`,
	{
		variants: {
			size: {
				md: "w-3 h-3",
			},
		},
		defaultVariants: {
			size: "md",
		},
	},
);

interface InputCheckboxProps
	extends VariantProps<typeof inputCheckboxVariants>,
		Omit<React.ComponentProps<"input">, "size" | "disabled"> {
	loading?: boolean;
}

export default function InputCheckbox({
	loading,
	variant,
	size,
	disabled,
	className,
	...props
}: InputCheckboxProps) {
	if (loading) {
		return (
			<Skeleton
				rounded="sm"
				className={inputCheckboxVariants({ variant: "none", size })}
			/>
		);
	}

	return (
		<label className={inputCheckboxWrapperVariants({ className })}>
			<input
				type="checkbox"
				className={inputCheckboxVariants({ variant, size, disabled })}
				{...props}
			/>
			<Icon svg={CheckIcon} className={inputCheckboxIconVariants({ size })} />
		</label>
	);
}
