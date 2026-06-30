import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-[#8B5A2B] text-white hover:bg-[#4A2C1A] focus-visible:outline-[#C77B30]",
    secondary:
      "border border-[#8B5A2B]/30 bg-white text-[#4A2C1A] hover:border-[#8B5A2B] hover:bg-[#F5EFE6]",
    light:
      "bg-white text-[#4A2C1A] hover:bg-[#F5EFE6] focus-visible:outline-white",
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
