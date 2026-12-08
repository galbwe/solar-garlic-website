export default function Card({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-card border-border bg-surface shadow-card border p-6 lg:p-10 ${className}`}
    >
      {children}
    </div>
  );
}
