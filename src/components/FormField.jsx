const inputClass =
  "mt-1 w-full rounded-lg border border-white/20 bg-navy px-3 py-2 text-sm text-white outline-none focus:border-brand-orange";

export default function FormField({ label, name, id = name, error, as: Tag = "input", children, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm">{label}</label>
      <Tag id={id} name={name} className={inputClass} aria-invalid={Boolean(error)} {...props}>
        {children}
      </Tag>
      {error && <p role="alert" className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
