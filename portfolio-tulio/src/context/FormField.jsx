export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  as = 'input',
  rows = 4,
}) {
  const baseClasses = `w-full px-4 py-2.5 rounded-xl bg-stage-bg border text-white placeholder-gray-500 focus:outline-none transition-colors ${
    error
      ? 'border-red-400 focus:border-red-400'
      : 'border-stage-border focus:border-pride-mint'
  }`;

  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium text-gray-200">
        {label}
      </label>

      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${baseClasses} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseClasses}
        />
      )}

      {error && <p className="text-xs text-red-400 font-medium">{error}</p>}
    </div>
  );
}