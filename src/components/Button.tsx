import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant = "primary" | "whatsapp" | "secondary" | "ghost" | "onDark";

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold min-h-[44px] whitespace-nowrap transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-65 disabled:pointer-events-none motion-reduce:hover:translate-y-0 motion-reduce:transition-none";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#5B6B54] text-white shadow-[0_4px_14px_rgba(91,107,84,0.22)] hover:bg-[#4B5A45] hover:shadow-[0_6px_18px_rgba(91,107,84,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]",
  whatsapp:
    "bg-[#25D366] text-[#1D211C] shadow-sm hover:bg-[#1FC15C] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]",
  secondary:
    "border border-[#2B2F2A]/25 bg-white/90 text-[#2B2F2A] shadow-sm hover:bg-[#E9DFD2]/55 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]",
  ghost:
    "text-[#5B6B54] bg-transparent hover:bg-[#E9DFD2]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]",
  onDark:
    "bg-white text-[#2B2F2A] shadow-sm hover:bg-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function ActionButton({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button className={buttonClasses(variant, className)} {...rest}>
      {children}
    </button>
  );
}

interface ActionLinkProps extends LinkProps {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function ActionLink({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ActionLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

interface ActionAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function ActionAnchor({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ActionAnchorProps) {
  return (
    <a className={buttonClasses(variant, className)} {...rest}>
      {children}
    </a>
  );
}
