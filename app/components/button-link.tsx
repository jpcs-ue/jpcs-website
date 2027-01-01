import { Link, type LinkProps } from "react-router";

const variants = {
  primary: "bg-brand text-on-brand hover:bg-brand-hover",
  secondary: "border border-line hover:bg-raised",
};

type ButtonLinkProps = Omit<LinkProps, "className"> & {
  variant?: keyof typeof variants;
};

export function ButtonLink({ variant = "primary", ...props }: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-14 items-center justify-center rounded-md px-6 font-medium ${variants[variant]}`}
    />
  );
}
