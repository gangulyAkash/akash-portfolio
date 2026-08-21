export default function EngineeringBackground() {
  return (
    <div
      className="engineering-background"
      aria-hidden="true"
    >

      {/* =====================================================
          BLUEPRINT GRID
      ===================================================== */}
      <div className="blueprint-grid"></div>


      {/* =====================================================
          MOVING CAD SCAN LINE
      ===================================================== */}
      <div className="cad-scan-line">
        <span></span>
      </div>
      <div className="cad-point point-1"></div>
      <div className="cad-point point-2"></div>
      <div className="cad-point point-3"></div>
      <div className="cad-point point-4"></div>


      {/* =====================================================
          BUILDING STRUCTURE
      ===================================================== */}
      <svg
        className="engineering-drawing building-drawing"
        viewBox="0 0 700 500"
        fill="none"
      >

        {/* Outer building */}
        <rect
          x="100"
          y="80"
          width="500"
          height="350"
        />

        {/* Columns */}
        <rect x="120" y="100" width="18" height="310" />
        <rect x="270" y="100" width="18" height="310" />
        <rect x="420" y="100" width="18" height="310" />
        <rect x="560" y="100" width="18" height="310" />

        {/* Main beams */}
        <line x1="100" y1="100" x2="600" y2="100" />
        <line x1="100" y1="190" x2="600" y2="190" />
        <line x1="100" y1="280" x2="600" y2="280" />
        <line x1="100" y1="370" x2="600" y2="370" />

        {/* Floor slabs */}
        <line x1="80" y1="190" x2="620" y2="190" />
        <line x1="80" y1="280" x2="620" y2="280" />
        <line x1="80" y1="370" x2="620" y2="370" />

        {/* Windows */}
        <rect x="155" y="125" width="70" height="40" />
        <rect x="305" y="125" width="70" height="40" />
        <rect x="455" y="125" width="70" height="40" />

        <rect x="155" y="215" width="70" height="40" />
        <rect x="305" y="215" width="70" height="40" />
        <rect x="455" y="215" width="70" height="40" />

        <rect x="155" y="305" width="70" height="40" />
        <rect x="305" y="305" width="70" height="40" />
        <rect x="455" y="305" width="70" height="40" />

        {/* Ground line */}
        <line x1="50" y1="430" x2="650" y2="430" />

        {/* Foundation */}
        <line x1="100" y1="430" x2="100" y2="455" />
        <line x1="600" y1="430" x2="600" y2="455" />
        <line x1="80" y1="455" x2="620" y2="455" />

        {/* Dimension line */}
        <line x1="100" y1="480" x2="600" y2="480" />

        {/* Dimension ticks */}
        <line x1="100" y1="470" x2="100" y2="490" />
        <line x1="600" y1="470" x2="600" y2="490" />

        {/* Dimension arrows */}
        <polyline points="115,476 100,480 115,484" />
        <polyline points="585,476 600,480 585,484" />

      </svg>


      {/* =====================================================
          LIGHT BUILDING ELEVATION
      ===================================================== */}
      <svg
        className="engineering-drawing elevation-drawing"
        viewBox="0 0 500 450"
        fill="none"
      >

        {/* Roof */}
        <path d="M70 150 L250 50 L430 150" />

        {/* Building */}
        <rect
          x="90"
          y="150"
          width="320"
          height="240"
        />

        {/* Floors */}
        <line x1="90" y1="230" x2="410" y2="230" />
        <line x1="90" y1="310" x2="410" y2="310" />

        {/* Vertical grid */}
        <line x1="170" y1="150" x2="170" y2="390" />
        <line x1="250" y1="150" x2="250" y2="390" />
        <line x1="330" y1="150" x2="330" y2="390" />

        {/* Windows */}
        <rect x="110" y="175" width="40" height="35" />
        <rect x="190" y="175" width="40" height="35" />
        <rect x="270" y="175" width="40" height="35" />
        <rect x="350" y="175" width="40" height="35" />

        <rect x="110" y="255" width="40" height="35" />
        <rect x="190" y="255" width="40" height="35" />
        <rect x="270" y="255" width="40" height="35" />
        <rect x="350" y="255" width="40" height="35" />

        {/* Door */}
        <rect x="225" y="325" width="50" height="65" />

        {/* Ground */}
        <line x1="40" y1="390" x2="460" y2="390" />

      </svg>


      {/* =====================================================
          HIGHWAY ALIGNMENT
      ===================================================== */}
      <svg
        className="engineering-drawing highway-drawing"
        viewBox="0 0 800 350"
        fill="none"
      >

        {/* Road boundaries */}
        <path
          d="M20 300 C180 260 220 100 410 130 C560 155 630 260 780 70"
        />

        <path
          d="M20 330 C180 290 235 130 410 160 C560 185 645 290 780 100"
        />

        {/* Center line */}
        <path
          d="M20 315 C180 275 228 115 410 145 C560 170 638 275 780 85"
          strokeDasharray="18 14"
        />

        {/* Road dimension */}
        <line x1="100" y1="320" x2="190" y2="320" />

      </svg>


      {/* =====================================================
          SMALL STRUCTURAL DETAIL
      ===================================================== */}
      <svg
        className="engineering-drawing detail-drawing"
        viewBox="0 0 300 300"
        fill="none"
      >

        {/* Column */}
        <rect x="120" y="40" width="60" height="200" />

        {/* Beam */}
        <rect x="50" y="40" width="200" height="35" />

        {/* Footing */}
        <path d="M80 240 H220 L250 270 H50 Z" />

        {/* Reinforcement */}
        <line x1="135" y1="80" x2="135" y2="220" />
        <line x1="150" y1="80" x2="150" y2="220" />
        <line x1="165" y1="80" x2="165" y2="220" />

        {/* Dimension */}
        <line x1="50" y1="285" x2="250" y2="285" />
        <line x1="50" y1="275" x2="50" y2="295" />
        <line x1="250" y1="275" x2="250" y2="295" />

      </svg>


      {/* =====================================================
          FLOATING CAD POINTS
      ===================================================== */}
      <div className="cad-point point-1"></div>
      <div className="cad-point point-2"></div>
      <div className="cad-point point-3"></div>
      <div className="cad-point point-4"></div>

    </div>
  );
}