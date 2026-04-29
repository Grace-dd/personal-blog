import { useTheme } from "../state/ThemeContext";

const themePalette = {
  light: {
    primary: "#111827",
    secondary: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.24)",
    radius: 26
  },
  sun: {
    primary: "#8a4b00",
    secondary: "#facc15",
    glow: "rgba(250, 204, 21, 0.28)",
    radius: 28
  },
  violet: {
    primary: "#6d28d9",
    secondary: "#22d3ee",
    glow: "rgba(109, 40, 217, 0.28)",
    radius: 22
  },
  meadow: {
    primary: "#166534",
    secondary: "#84cc16",
    glow: "rgba(34, 197, 94, 0.26)",
    radius: 24
  },
  prism: {
    primary: "#ea580c",
    secondary: "#7c3aed",
    glow: "rgba(124, 58, 237, 0.22)",
    radius: 20
  },
  blue: {
    primary: "#0f3f8c",
    secondary: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.24)",
    radius: 22
  },
  pink: {
    primary: "#be185d",
    secondary: "#f9a8d4",
    glow: "rgba(244, 114, 182, 0.24)",
    radius: 30
  }
};

export default function BrandMark({ size = 84, animated = false, label = "MuseBlog" }) {
  const { theme } = useTheme();
  const palette = themePalette[theme] || themePalette.light;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${animated ? "animate-brand-breathe" : ""}`}
      style={{ height: size, width: size }}
      aria-label={label}
    >
      <span
        className="absolute inset-0 rounded-[28%] blur-xl"
        style={{ background: palette.glow }}
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 96 96"
        fill="none"
        className="relative"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="muse-gradient" x1="12" x2="84" y1="14" y2="82">
            <stop offset="0%" stopColor={palette.secondary} />
            <stop offset="100%" stopColor={palette.primary} />
          </linearGradient>
        </defs>
        <rect
          x="10"
          y="10"
          width="76"
          height="76"
          rx={palette.radius}
          fill="url(#muse-gradient)"
          opacity="0.18"
        />
        <path
          d="M29 28C29 24.6863 31.6863 22 35 22H61C64.3137 22 67 24.6863 67 28V68C67 71.3137 64.3137 74 61 74H35C31.6863 74 29 71.3137 29 68V28Z"
          stroke={palette.primary}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M38 35L48 51L58 35"
          stroke={palette.primary}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38 59H58"
          stroke={palette.secondary}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
