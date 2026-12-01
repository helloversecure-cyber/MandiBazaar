/** Red message shown directly under a form field. Renders nothing when empty. */
export function FieldError({ message, id }: { message?: string | null; id?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-xs font-medium text-red-600">
      {message}
    </p>
  );
}

/** Banner for errors that are not tied to one field. */
export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">
      {message}
    </p>
  );
}

/** Tailwind classes for an input, red when invalid. */
export function inputClass(
  invalid?: boolean,
  base = "w-full rounded-xl border bg-card px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:ring-2"
) {
  return `${base} ${invalid ? "border-red-400 focus:ring-red-200 dark:focus:ring-red-900/50" : "border-line focus:border-brand-500 focus:ring-brand-100 dark:focus:ring-brand-900/50"}`;
}
