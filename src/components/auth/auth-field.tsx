import { cn } from "@/lib/utils";

export function AuthField({
  label,
  id,
  name,
  type = "text",
  autoComplete,
  required = false,
}: {
  label: string;
  id: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={id} className="block space-y-2 text-sm">
      <span className="font-medium text-foreground">{label}</span>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className={cn(
          "flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-none transition-colors",
          "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        )}
      />
    </label>
  );
}
