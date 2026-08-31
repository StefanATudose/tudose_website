
interface CircularProgressProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
  color?: string;
  ariaLabel?: string;
}

export function CircularProgress({
  size = 36,
  className = "",
  strokeWidth = 3.5,
  color = "#DB5F32",
  ariaLabel = "Loading image...",
}: CircularProgressProps) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      role="status"
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <svg
        className="animate-spin"
        width={size}
        height={size}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Track Circle */}
        <circle
          cx="22"
          cy="22"
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-white/20"
        />
        {/* Foreground Animated Progress Arc */}
        <circle
          cx="22"
          cy="22"
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * 0.72}
        />
      </svg>
      <span className="sr-only">{ariaLabel}</span>
    </div>
  );
}
