"use client"

interface RiskGaugeProps {
  score: number
  level: "low" | "medium" | "high" | null
}

export default function RiskGauge({ score, level }: RiskGaugeProps) {
  const getColor = () => {
    if (!level) return "from-gray-400 to-gray-500"
    if (level === "low") return "from-emerald-400 to-emerald-500"
    if (level === "medium") return "from-amber-400 to-amber-500"
    return "from-red-400 to-red-600"
  }

  const getBackgroundColor = () => {
    if (!level) return "bg-gray-100 dark:bg-gray-900"
    if (level === "low") return "bg-emerald-50 dark:bg-emerald-950"
    if (level === "medium") return "bg-amber-50 dark:bg-amber-950"
    return "bg-red-50 dark:bg-red-950"
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className={`relative w-40 h-40 rounded-full ${getBackgroundColor()} flex items-center justify-center`}>
        <svg className="w-full h-full" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-border opacity-30"
          />

          {/* Progress circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeDasharray={`${(score / 100) * 565.48} 565.48`}
            strokeLinecap="round"
            transform="rotate(-90 100 100)"
            className="transition-all duration-500"
          />

          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className={`stop-color-${getColor().split(" ")[0].split("-")[1]}`} />
              <stop offset="100%" className={`stop-color-${getColor().split(" ")[1].split("-")[1]}`} />
            </linearGradient>
          </defs>
        </svg>

        {/* Center text */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-foreground">{score}</span>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Risk %</span>
        </div>
      </div>

      {/* Score label */}
      {level && (
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Assessment</p>
          <p
            className={`text-lg font-bold mt-1 ${
              level === "low"
                ? "text-emerald-600 dark:text-emerald-400"
                : level === "medium"
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-red-600 dark:text-red-400"
            }`}
          >
            {level.toUpperCase()} RISK
          </p>
        </div>
      )}
    </div>
  )
}
