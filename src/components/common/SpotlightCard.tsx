import type { HTMLAttributes, MouseEvent, ReactNode } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "light" | "dark";
}

export default function SpotlightCard({
  children,
  className = "",
  variant = "light",
  onMouseMove,
  ...props
}: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--mx", `${x}px`);
    event.currentTarget.style.setProperty("--my", `${y}px`);
    onMouseMove?.(event);
  };

  return (
    <div
      className={`spotlight-card ${
        variant === "dark" ? "spotlight-card-dark" : ""
      } ${className}`}
      onMouseMove={handleMouseMove}
      {...props}
    >
      {children}
    </div>
  );
}
