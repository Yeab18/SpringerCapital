import { HTMLAttributes } from "react";

type PanelProps = HTMLAttributes<HTMLDivElement>;

export default function Panel({ className = "", children, ...rest }: PanelProps) {
  return (
    <div
      className={`rounded-2xl border border-surface-lighter bg-surface-light p-5 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
