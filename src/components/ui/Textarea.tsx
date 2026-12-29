import type { JSX } from "solid-js";
import { splitProps } from "solid-js";

type TextareaVariant = "primary" | "secondary" | "ghost";
type TextareaSize = "sm" | "md" | "lg";

type TextareaProps = JSX.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  variant?: TextareaVariant;
  size?: TextareaSize;
};

export default function Textarea(props: TextareaProps): JSX.Element {
  const [local, rest] = splitProps(props, ["variant", "size", "class"]);

  const variant = local.variant ?? "primary";
  const size = local.size ?? "md";
  const className = local.class;

  const base =
    "w-full rounded-md border transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-200 dark:focus:ring-offset-black";

  const variants: Record<TextareaVariant, string> = {
    primary:
      "bg-white text-gray-900 border-gray-300 placeholder:text-gray-400 focus:ring-blue-500 focus:border-blue-500 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-700 dark:placeholder:text-neutral-500 dark:focus:ring-blue-400 dark:focus:border-blue-400",
    secondary:
      "bg-gray-50 text-gray-900 border-gray-200 placeholder:text-gray-400 focus:ring-gray-300 focus:border-gray-300 dark:bg-neutral-900/70 dark:text-neutral-100 dark:border-neutral-700 dark:placeholder:text-neutral-500 dark:focus:ring-neutral-600 dark:focus:border-neutral-600",
    ghost:
      "bg-transparent text-gray-700 border-gray-200 placeholder:text-gray-400 focus:ring-blue-300 dark:text-neutral-200 dark:border-neutral-700 dark:placeholder:text-neutral-500 dark:focus:ring-neutral-600",
  };

  const sizes: Record<TextareaSize, string> = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-sm",
    lg: "px-4 py-3 text-base",
  };

  const disabledClass = rest.disabled
    ? "opacity-50 cursor-not-allowed pointer-events-none"
    : "";

  const classes = [
    base,
    variants[variant],
    sizes[size],
    disabledClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <textarea class={classes} {...rest}>
      {props.children}
    </textarea>
  );
}
