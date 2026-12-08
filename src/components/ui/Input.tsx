export default function Input({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`rounded-control border-lavender/50 bg-purple-dark placeholder:text-muted focus:border-lavender focus:ring-lavender/40 block h-14 w-full border px-6 text-white focus:ring-4 focus:outline-none ${className}`}
    />
  );
}
