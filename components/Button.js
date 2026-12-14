import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none";

const sizes = {
  sm: "text-[0.7rem] px-5 py-2.5",
  md: "text-[0.78rem] px-7 py-3.5",
  lg: "text-[0.82rem] px-9 py-4",
};

const variants = {
  primary:
    "bg-burgundy text-cream hover:bg-burgundy-deep shadow-sm hover:shadow-xl hover:shadow-burgundy/20 hover:-translate-y-0.5",
  light:
    "bg-cream text-ink hover:bg-white hover:-translate-y-0.5 shadow-sm hover:shadow-xl",
  ink: "bg-ink text-cream hover:bg-black hover:-translate-y-0.5",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream",
  outlineLight:
    "border border-cream/50 text-cream hover:bg-cream hover:text-ink backdrop-blur-sm",
  ghost: "text-ink hover:text-burgundy",
};

export default function Button({
  href,
  as,
  variant = "primary",
  size = "md",
  uppercase = true,
  className = "",
  children,
  ...rest
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${
    uppercase ? "uppercase tracking-[0.14em]" : "tracking-wide"
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const Tag = as || "button";
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  );
}
