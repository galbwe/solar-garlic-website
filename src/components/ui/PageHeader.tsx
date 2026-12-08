interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Tighter spacing, for layouts that must fit the screen height */
  compact?: boolean;
}

export default function PageHeader({
  title,
  subtitle,
  compact = false,
}: PageHeaderProps) {
  const spacing = compact ? "my-3 lg:my-4" : "mt-10 mb-6 lg:mt-16 lg:mb-10";

  return (
    <header className={`text-center ${spacing}`}>
      <h1 className="font-display text-yellow text-6xl leading-none tracking-wide lg:text-8xl">
        {title}
      </h1>
      {!!subtitle && <p className="text-muted mt-2 text-lg">{subtitle}</p>}
    </header>
  );
}
