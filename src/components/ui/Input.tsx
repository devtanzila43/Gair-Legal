import React from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export function Input({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label &&
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-navy-deep mb-1.5">

          {label}
        </label>
      }
      <input
        id={inputId}
        className={`
          w-full px-4 py-3 rounded-md border bg-white text-navy-deep placeholder-slate-400
          focus:outline-none focus:ring-2 focus:ring-blue-royal/20 focus:border-blue-royal
          transition-all duration-200
          ${error ? 'border-red-500' : 'border-slate-200'}
          ${className}
        `}
        {...props} />

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>);

}