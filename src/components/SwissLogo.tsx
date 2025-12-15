export function SwissLogo() {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="swiss-logo"
    >
      {/* Outer square */}
      <rect
        x="10"
        y="10"
        width="100"
        height="100"
        stroke="white"
        strokeWidth="2"
        fill="none"
      />
      
      {/* Inner geometric divisions */}
      <line
        x1="60"
        y1="10"
        x2="60"
        y2="110"
        stroke="white"
        strokeWidth="2"
      />
      
      <line
        x1="10"
        y1="60"
        x2="110"
        y2="60"
        stroke="white"
        strokeWidth="2"
      />
      
      {/* Accent circle */}
      <circle
        cx="60"
        cy="60"
        r="15"
        fill="#E63946"
      />
      
      {/* Diagonal lines for visual interest */}
      <line
        x1="10"
        y1="10"
        x2="110"
        y2="110"
        stroke="white"
        strokeWidth="1"
        opacity="0.3"
      />
      
      <line
        x1="110"
        y1="10"
        x2="10"
        y2="110"
        stroke="white"
        strokeWidth="1"
        opacity="0.3"
      />
    </svg>
  );
}
