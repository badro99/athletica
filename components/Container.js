export default function Container({ children, className = "", size = "default" }) {
  const max =
    size === "narrow"
      ? "max-w-3xl"
      : size === "wide"
      ? "max-w-[1480px]"
      : "max-w-7xl";
  return (
    <div className={`${max} mx-auto w-full px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
