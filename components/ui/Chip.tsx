import { ButtonHTMLAttributes } from "react";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export default function Chip({ selected, className = "", children, ...rest }: ChipProps) {
  return (
    <button
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        selected
          ? "bg-accent-500 text-surface"
          : "bg-surface-light text-slate-300 hover:bg-surface-lighter"
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
