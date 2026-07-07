import { HTMLAttributes } from "react";

type EyebrowProps = HTMLAttributes<HTMLSpanElement>;

export default function Eyebrow({ className = "", children, ...rest }: EyebrowProps) {
  return (
    <span
      className={`text-xs font-semibold uppercase tracking-widest text-slate-400 ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
