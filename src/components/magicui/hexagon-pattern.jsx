import { useId } from "react";
import { cn } from "@/lib/utils";

export function HexagonPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  hexagons = [],
  className,
  strokeDasharray = "0",
  ...props
}) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-slate-950/5 stroke-slate-950/10",
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          {/* Hexagon Path: (20,0) (37,10) (37,30) (20,40) (3,30) (3,10) */}
          <path
            d="M20 0L38 10V30L20 40L2 30V10L20 0Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}
