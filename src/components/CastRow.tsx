export function CastRow({
  name,
  label,
  image,
  description,
  onOpen,
}: {
  name: string;
  label?: string;
  image: string;
  description?: string;
  onOpen?: () => void;
}) {
  const content = (
    <>
      <img
        src={image}
        width={96}
        height={96}
        loading="lazy"
        alt={name}
        className="h-24 w-24 shrink-0 object-cover object-center"
      />
      <div className="pt-1">
        <p
          className={`font-medium text-foreground ${onOpen ? "transition-colors duration-200 group-hover:text-gold" : ""}`}
        >
          {name}
        </p>
        {label && <p className="mt-0.5 text-sm uppercase tracking-[0.12em] text-gold">{label}</p>}
        {description && (
          <p className="mt-1 text-base text-foreground leading-relaxed">{description}</p>
        )}
      </div>
    </>
  );

  if (!onOpen) {
    return <div className="flex items-start gap-4 min-h-[44px]">{content}</div>;
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full items-start gap-4 min-h-[44px] text-left cursor-pointer"
    >
      {content}
    </button>
  );
}
