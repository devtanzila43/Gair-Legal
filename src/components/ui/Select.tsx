import React from 'react';
import { ChevronDown } from 'lucide-react';
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: {
    value: string;
    label: string;
  }[];
}
export function Select({
  label,
  error,
  options,
  className = '',
  id,
  ...props
}: SelectProps) {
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
      <div className="relative">
        <select
          id={inputId}
          className={`
            w-full px-4 py-3 rounded-md border bg-white text-navy-deep appearance-none
            focus:outline-none focus:ring-2 focus:ring-blue-royal/20 focus:border-blue-royal
            transition-all duration-200
            ${error ? 'border-red-500' : 'border-slate-200'}
            ${className}
          `}
          {...props}>

          <option value="" disabled selected>
            Select an option
          </option>
          {options.map((option) =>
          <option key={option.value} value={option.value}>
              {option.label}
            </option>
          )}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
          <ChevronDown size={16} />
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>);

}