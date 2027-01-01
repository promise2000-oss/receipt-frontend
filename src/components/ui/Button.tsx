import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const VARIANTS: Record<ButtonVariant, string> = {
  /* Primary action: emerald fill + white text. */
  primary:
    "bg-tallyra-accent text-white hover:bg-tallyra-accent-hover active:bg-tallyra-accent-active",
  /* Secondary: transparent with a border in the text colour. */
  outline:
    "border border-tallyra-border bg-transparent text-tallyra-text-primary hover:bg-tallyra-bg-input",
  /* Tertiary: no border, accent text. */
  ghost:
    "bg-transparent text-tallyra-accent hover:bg-tallyra-bg-input hover:text-tallyra-text-primary",
  /* Destructive — outline in error red. */
  danger:
    "border border-tallyra-error text-tallyra-error hover:bg-tallyra-error/12",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-11 px-3.5 text-[13px] gap-1.5",
  md: "h-12 px-5 text-sm gap-2",
  lg: "h-13 px-6 text-[15px] gap-2",
  icon: "h-11 w-11",
};

const BASE =
  "inline-flex select-none items-center justify-center rounded-button font-medium tracking-[0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vg-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-vg-surface-1 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...rest}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}