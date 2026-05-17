export default function Button({
  children,
  variant = "solid",
  className = "",
  ...props
}) {
  const variantStyles = {
    solid:
      "btn btn-primary btn-md rounded-full px-6 py-3 text-base font-semibold shadow-[0_24px_60px_rgba(212,175,55,0.18)]",
    outline:
      "btn btn-outline btn-md rounded-full border-white/15 text-white hover:border-primary hover:text-primary",
    ghost: "btn btn-ghost btn-md rounded-full text-white/90 hover:bg-white/5",
  };

  return (
    <button
      className={`${variantStyles[variant] ?? variantStyles.solid} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
