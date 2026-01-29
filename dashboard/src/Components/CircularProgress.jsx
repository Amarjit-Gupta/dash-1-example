const CircularProgress = ({ percent, size = 68, strokeWidth = 10, gapAngle = 90, trackColor = "#e5e7eb", label }) => {

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const visibleLength = ((360 - gapAngle) / 360) * circumference;
  const gapLength = circumference - visibleLength;
  const progressLength = (percent / 100) * visibleLength;
  const rotation = 90 + gapAngle / 2;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "10px" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`gradient-${percent}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#4FE2DC" />
          </linearGradient>
        </defs>

        <g transform={`rotate(${rotation} ${size / 2} ${size / 2})`}>
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={trackColor}
            strokeWidth={strokeWidth}
            strokeDasharray={`${visibleLength} ${gapLength}`}
            strokeLinecap="butt"
          />

          {/* Progress Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={`url(#gradient-${percent})`}
            strokeWidth={strokeWidth}
            strokeDasharray={`${progressLength} ${circumference}`}
            strokeLinecap="butt"
            style={{ transition: "stroke-dasharray 0.5s ease" }}
          />
        </g>

        {/* Center Percentage */}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="18px"
          fontWeight="600"
          fill="#111"

        >
          {percent}%
        </text>
      </svg>

      {/* Bottom Label */}
      <div style={{ fontSize: "11px", fontWeight: 400, textAlign: "center", marginTop: "-10px", color: "#3C4D4D" }}>
        {label}
      </div>
    </div>
  );
}

export default CircularProgress;
