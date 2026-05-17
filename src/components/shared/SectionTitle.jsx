export default function SectionTitle({
  eyebrow,
  title,
  description,
  className = "",
}) {
  return (
    <div className={`space-y-4 ${className} text-center`}>
      {eyebrow && (
        <p className="text-xs text-primary font-semibold">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-base-content">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm md:text-base leading-7 text-base-content/70 text-center mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
