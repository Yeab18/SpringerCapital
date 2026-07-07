import { InputHTMLAttributes } from "react";

type NumberFieldProps = InputHTMLAttributes<HTMLInputElement>;

export default function NumberField({ className = "", ...rest }: NumberFieldProps) {
  return (
    <input
      type="number"
      className={`rounded-lg border border-surface-lighter bg-surface px-3 py-1.5 text-sm text-slate-200 outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 ${className}`}
      {...rest}
    />
  );
}
