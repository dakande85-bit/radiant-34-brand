import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import type { ComponentProps } from "react";
// shadcn/ui Button, adapted for the studio theme
const styles = cva(
  "inline-flex items-center justify-center gap-3 rounded-full font-medium transition-colors disabled:opacity-60 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-forest text-white hover:bg-clay px-6 py-4",
        outline: "border px-5 py-3 hover:bg-white",
        ghost: "p-3 hover:bg-black/5",
      },
    },
  },
);
export function Button({
  asChild,
  variant = "default",
  className,
  ...props
}: ComponentProps<"button"> & {
  asChild?: boolean;
  variant?: "default" | "outline" | "ghost";
}) {
  const Tag = asChild ? Slot : "button";
  return <Tag className={twMerge(styles({ variant }), className)} {...props} />;
}
