import Link from "next/link";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  icon?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  icon = true,
}: ButtonProps) {
  const isExternal = href.startsWith("tel:") || href.startsWith("mailto:");

  const content = (
    <span
      className={cn(
        "focus-ring group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-7 py-4 text-sm font-semibold tracking-wide transition-colors duration-300",
        variant === "primary" &&
          "bg-accent text-accent-ink hover:bg-ink",
        variant === "ghost" &&
          "border border-border text-ink hover:border-accent hover:text-accent",
        className
      )}
    >
      {children}
      {icon && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </span>
  );

  return (
    <Magnetic>
      {isExternal ? (
        <a href={href}>{content}</a>
      ) : (
        <Link href={href}>{content}</Link>
      )}
    </Magnetic>
  );
}
