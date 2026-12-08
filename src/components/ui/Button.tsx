import Link from "next/link";

const BASE =
  "inline-flex h-12 cursor-pointer items-center justify-center rounded-control px-6 font-bold tracking-wide uppercase ring-lavender/40 focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS = {
  primary: "bg-lavender text-purple-dark hover:bg-lavender-light",
  secondary:
    "border-2 border-yellow bg-transparent text-yellow hover:bg-yellow/10",
};

type ButtonProps = { variant?: keyof typeof VARIANTS } & (
  | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
);

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;

  if (props.href === undefined) {
    return <button type="button" {...props} className={classes} />;
  }

  const { href, ...rest } = props;
  return href.startsWith("/") ? (
    <Link {...rest} href={href} className={classes} />
  ) : (
    <a {...rest} href={href} className={classes} />
  );
}
