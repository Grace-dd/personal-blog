import { useTheme } from "../../state/ThemeContext";

const useThemeKind = () => {
  const { theme } = useTheme();

  return {
    theme,
    isSun: theme === "sun",
    isViolet: theme === "violet",
    isMeadow: theme === "meadow",
    isPrism: theme === "prism",
    isBlue: theme === "blue",
    isPink: theme === "pink",
    isLight: theme === "light"
  };
};

export function HomeIcon({ active = false }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4.75 11L12 5.25L19.25 11V18C19.25 19.2426 18.2426 20.25 17 20.25H7C5.75736 20.25 4.75 19.2426 4.75 18V11Z"
          stroke="currentColor"
          strokeWidth={active ? "2.3" : "1.9"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 20.25V15.75C10 14.9216 10.6716 14.25 11.5 14.25H12.5C13.3284 14.25 14 14.9216 14 15.75V20.25"
          stroke="currentColor"
          strokeWidth={active ? "2.3" : "1.9"}
          strokeLinecap="round"
        />
        <path
          d="M12 8.25C12.47 7.65 13.1 7.35 13.67 7.35C14.7 7.35 15.4 8.17 15.4 9.04C15.4 10.42 13.74 11.34 12 12.55C10.26 11.34 8.6 10.42 8.6 9.04C8.6 8.17 9.3 7.35 10.33 7.35C10.9 7.35 11.53 7.65 12 8.25Z"
          fill="currentColor"
          opacity="0.22"
        />
      </svg>
    );
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4.75 10.75L12 5L19.25 10.75V18C19.25 19.2426 18.2426 20.25 17 20.25H7C5.75736 20.25 4.75 19.2426 4.75 18V10.75Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M9.5 20.25V14H14.5V20.25"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M17.5 6.75L18.2 7.45L19.3 6.35M5.65 7.9L6.1 8.35L6.9 7.55"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M5 11L12 5.25L19 11V18C19 19.1046 18.1046 20 17 20H7C5.89543 20 5 19.1046 5 18V11Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M9.75 20V14.5H14.25V20"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M15.75 8.5C16.4 7.65 17.3 7.3 18.2 7.3C18.15 8.75 17.1 10 15.75 10.35"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4.9 10.4L12 4.9L19.1 10.4V18C19.1 19.1598 18.1598 20.1 17 20.1H7C5.8402 20.1 4.9 19.1598 4.9 18V10.4Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M9.35 20.1V13.9H14.65V20.1"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M17.2 7.2L18 8M18.95 6.2L19.35 6.6M5.75 7.15L6.45 7.85"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4.9 10.5L12 5.1L19.1 10.5V18C19.1 19.1598 18.1598 20.1 17 20.1H7C5.8402 20.1 4.9 19.1598 4.9 18V10.5Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M9.4 20.1V14.2H14.6V20.1"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M6.5 9.15H17.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4.85 10.75L12 5.1L19.15 10.75V17.85C19.15 19.1 18.1 20.15 16.85 20.15H7.15C5.9 20.15 4.85 19.1 4.85 17.85V10.75Z"
          stroke="currentColor"
          strokeWidth={active ? "2.25" : "1.85"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.7 20.15V14.75H14.3V20.15"
          stroke="currentColor"
          strokeWidth={active ? "2.25" : "1.85"}
          strokeLinecap="round"
        />
        <path
          d="M12 8.15C12.39 7.65 12.92 7.4 13.39 7.4C14.25 7.4 14.84 8.08 14.84 8.81C14.84 9.97 13.45 10.74 12 11.76C10.55 10.74 9.16 9.97 9.16 8.81C9.16 8.08 9.75 7.4 10.61 7.4C11.08 7.4 11.61 7.65 12 8.15Z"
          fill="currentColor"
          opacity="0.2"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M4.75 10.5L12 4.75L19.25 10.5V18C19.25 19.2426 18.2426 20.25 17 20.25H7C5.75736 20.25 4.75 19.2426 4.75 18V10.5Z"
        stroke="currentColor"
        strokeWidth={active ? "2.2" : "1.8"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.25 20.25V13.75H14.75V20.25"
        stroke="currentColor"
        strokeWidth={active ? "2.2" : "1.8"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatIcon({ active = false }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M6 18.75L3.75 20.25V8C3.75 6.75736 4.75736 5.75 6 5.75H18C19.2426 5.75 20.25 6.75736 20.25 8V15.75C20.25 16.9926 19.2426 18 18 18H7.5L6 18.75Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="11.5" r="1" fill="currentColor" />
        <circle cx="12" cy="11.5" r="1" fill="currentColor" />
        <circle cx="15" cy="11.5" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M6 18.75L3.75 20.25V7.35C3.75 6.10736 4.75736 5.1 6 5.1H18C19.2426 5.1 20.25 6.10736 20.25 7.35V15C20.25 16.2426 19.2426 17.25 18 17.25H7.75L6 18.75Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M7.9 9.5H16.15M7.9 12.75H13.35"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
        <path
          d="M16.8 7.1L17.4 7.7L18.3 6.8"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M6 18.75L4.1 20V7.25C4.1 6.14543 4.99543 5.25 6.1 5.25H17.9C19.0046 5.25 19.9 6.14543 19.9 7.25V14.95C19.9 16.0546 19.0046 16.95 17.9 16.95H7.55L6 18.75Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M8.15 9.35H15.85M8.15 12.65H12.85"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M6 18.75L3.9 20.2V7.15C3.9 5.9852 4.8352 5.05 6 5.05H18C19.1648 5.05 20.1 5.9852 20.1 7.15V15C20.1 16.1648 19.1648 17.1 18 17.1H7.55L6 18.75Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <circle cx="8.75" cy="11.1" r="0.8" fill="currentColor" />
        <circle cx="12" cy="11.1" r="0.8" fill="currentColor" />
        <circle cx="15.25" cy="11.1" r="0.8" fill="currentColor" />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M6 18.8L3.95 20.2V7.2C3.95 6.0352 4.8852 5.1 6.05 5.1H17.95C19.1148 5.1 20.05 6.0352 20.05 7.2V15C20.05 16.1648 19.1148 17.1 17.95 17.1H7.55L6 18.8Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
        <path
          d="M7.95 9.5H16.05M7.95 12.7H13.7"
          stroke="currentColor"
          strokeWidth={active ? "2.1" : "1.7"}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M6 18.8L4.1 20V7.25C4.1 6.14543 4.99543 5.25 6.1 5.25H17.9C19.0046 5.25 19.9 6.14543 19.9 7.25V14.95C19.9 16.0546 19.0046 16.95 17.9 16.95H7.6L6 18.8Z"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="11.2" r="0.85" fill="currentColor" />
        <circle cx="12" cy="11.2" r="0.85" fill="currentColor" />
        <circle cx="15" cy="11.2" r="0.85" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M6 18.75L3.75 20.25V7C3.75 5.75736 4.75736 4.75 6 4.75H18C19.2426 4.75 20.25 5.75736 20.25 7V15C20.25 16.2426 19.2426 17.25 18 17.25H7.5L6 18.75Z"
        stroke="currentColor"
        strokeWidth={active ? "2.2" : "1.8"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 9.5H16M8 13H12.5"
        stroke="currentColor"
        strokeWidth={active ? "2.2" : "1.8"}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProfileIcon({ active = false }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle
          cx="12"
          cy="8.1"
          r="3.35"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
        />
        <path
          d="M6 18.75C6.96 16.34 9.3 14.9 12 14.9C14.7 14.9 17.04 16.34 18 18.75"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
        <circle cx="10.7" cy="7.7" r="0.3" fill="currentColor" />
        <circle cx="13.3" cy="7.7" r="0.3" fill="currentColor" />
      </svg>
    );
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle
          cx="12"
          cy="8.1"
          r="3.35"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
        />
        <path
          d="M5.95 18.95C6.75 16.4 9.15 14.85 12 14.85C14.85 14.85 17.25 16.4 18.05 18.95"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
        <path
          d="M16.7 6.25L17.25 6.8L18.05 6"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle
          cx="12"
          cy="8.2"
          r="3.3"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
        />
        <path
          d="M6.05 18.8C6.92 16.35 9.25 14.9 12 14.9C14.75 14.9 17.08 16.35 17.95 18.8"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle
          cx="12"
          cy="8.15"
          r="3.35"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
        />
        <path
          d="M5.9 18.95C6.72 16.44 9.13 14.9 12 14.9C14.87 14.9 17.28 16.44 18.1 18.95"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
        <path
          d="M16.95 5.7L17.55 6.3M18.4 7.2L19 7.8"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle
          cx="12"
          cy="8.05"
          r="3.25"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
        />
        <path
          d="M6.15 18.75C7.1 16.43 9.37 15.05 12 15.05C14.63 15.05 16.9 16.43 17.85 18.75"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
        <path
          d="M16.7 6.55H18.65M17.675 5.575V7.525"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle
          cx="12"
          cy="8.15"
          r="3.3"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
        />
        <path
          d="M6.05 18.8C7.03 16.42 9.34 14.98 12 14.98C14.66 14.98 16.97 16.42 17.95 18.8"
          stroke="currentColor"
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
        />
        <path
          d="M15.65 6.95C16.02 6.48 16.52 6.25 16.97 6.25C17.76 6.25 18.3 6.87 18.3 7.54C18.3 8.59 17.03 9.29 15.7 10.22C14.37 9.29 13.1 8.59 13.1 7.54C13.1 6.87 13.64 6.25 14.43 6.25C14.88 6.25 15.38 6.48 15.75 6.95Z"
          fill="currentColor"
          opacity="0.18"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <circle
        cx="12"
        cy="8.25"
        r="3.5"
        stroke="currentColor"
        strokeWidth={active ? "2.2" : "1.8"}
      />
      <path
        d="M5.75 19.25C6.59127 16.5245 9.09204 14.75 12 14.75C14.908 14.75 17.4087 16.5245 18.25 19.25"
        stroke="currentColor"
        strokeWidth={active ? "2.2" : "1.8"}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeartIcon({ filled = false, active = false }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"}>
        <path
          d="M12 20.1C11.74 20.1 11.49 20.01 11.29 19.84L6.12 15.35C3.64 13.2 3.32 9.48 5.47 7.14C7.18 5.27 10.05 5.27 11.76 7.14L12 7.4L12.24 7.14C13.95 5.27 16.82 5.27 18.53 7.14C20.68 9.48 20.36 13.2 17.88 15.35L12.71 19.84C12.51 20.01 12.26 20.1 12 20.1Z"
          stroke={filled ? "none" : "currentColor"}
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"}>
        <path
          d="M12 20.05C11.77 20.05 11.55 19.97 11.38 19.81L5.8 14.75C3.15 12.34 2.88 8.28 5.22 5.82C7.31 3.63 10.74 3.63 12.83 5.82L12 6.68L11.17 5.82C13.26 3.63 16.69 3.63 18.78 5.82C21.12 8.28 20.85 12.34 18.2 14.75L12.62 19.81C12.45 19.97 12.23 20.05 12 20.05Z"
          stroke={filled ? "none" : "currentColor"}
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"}>
        <path
          d="M12 20.25C11.75 20.25 11.5 20.16 11.31 19.99L5.49 14.71C2.72 12.2 2.43 7.98 4.86 5.43C7.03 3.16 10.62 3.16 12.79 5.43L12 6.26L11.21 5.43C13.38 3.16 16.97 3.16 19.14 5.43C21.57 7.98 21.28 12.2 18.51 14.71L12.69 19.99C12.5 20.16 12.25 20.25 12 20.25Z"
          stroke={filled ? "none" : "currentColor"}
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"}>
        <path
          d="M12 20.1C11.76 20.1 11.53 20.02 11.35 19.86L5.64 14.67C2.94 12.22 2.66 8.11 5.05 5.61C7.18 3.39 10.69 3.39 12.82 5.61L12 6.46L11.18 5.61C13.31 3.39 16.82 3.39 18.95 5.61C21.34 8.11 21.06 12.22 18.36 14.67L12.65 19.86C12.47 20.02 12.24 20.1 12 20.1Z"
          stroke={filled ? "none" : "currentColor"}
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"}>
        <path
          d="M12 20.1C11.77 20.1 11.54 20.02 11.36 19.86L5.66 14.68C2.95 12.22 2.67 8.09 5.07 5.58C7.21 3.35 10.72 3.35 12.86 5.58L12 6.47L11.14 5.58C13.28 3.35 16.79 3.35 18.93 5.58C21.33 8.09 21.05 12.22 18.34 14.68L12.64 19.86C12.46 20.02 12.23 20.1 12 20.1Z"
          stroke={filled ? "none" : "currentColor"}
          strokeWidth={active ? "2.2" : "1.8"}
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"}>
        <path
          d="M12 20.25C11.75 20.25 11.5 20.16 11.31 19.99L5.49 14.71C2.72 12.2 2.43 7.98 4.86 5.43C7.03 3.16 10.62 3.16 12.79 5.43L12 6.26L11.21 5.43C13.38 3.16 16.97 3.16 19.14 5.43C21.57 7.98 21.28 12.2 18.51 14.71L12.69 19.99C12.5 20.16 12.25 20.25 12 20.25Z"
          stroke={filled ? "none" : "currentColor"}
          strokeWidth={active ? "2.25" : "1.85"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"}>
      <path
        d="M12 20.25C11.75 20.25 11.5 20.16 11.31 19.99L5.49 14.71C2.72 12.2 2.43 7.98 4.86 5.43C7.03 3.16 10.62 3.16 12.79 5.43L12 6.26L11.21 5.43C13.38 3.16 16.97 3.16 19.14 5.43C21.57 7.98 21.28 12.2 18.51 14.71L12.69 19.99C12.5 20.16 12.25 20.25 12 20.25Z"
        stroke={filled ? "none" : "currentColor"}
        strokeWidth={active ? "2.2" : "1.8"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CommentIcon() {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M6 17.75L3.75 19.25V7.5C3.75 6.25736 4.75736 5.25 6 5.25H18C19.2426 5.25 20.25 6.25736 20.25 7.5V14.5C20.25 15.7426 19.2426 16.75 18 16.75H7.5L6 17.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9.2" cy="11.2" r="0.75" fill="currentColor" />
        <circle cx="12" cy="11.2" r="0.75" fill="currentColor" />
        <circle cx="14.8" cy="11.2" r="0.75" fill="currentColor" />
      </svg>
    );
  }

  if (isViolet || isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M6 17.75L3.75 19.25V7.5C3.75 6.25736 4.75736 5.25 6 5.25H18C19.2426 5.25 20.25 6.25736 20.25 7.5V14.5C20.25 15.7426 19.2426 16.75 18 16.75H7.5L6 17.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.25 9.6H15.75M8.25 12.8H12.75"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M6 17.75L3.75 19.25V7.5C3.75 6.25736 4.75736 5.25 6 5.25H18C19.2426 5.25 20.25 6.25736 20.25 7.5V14.5C20.25 15.7426 19.2426 16.75 18 16.75H7.5L6 17.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.25 10.05H15.75M8.25 13.05H12.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M6 17.75L3.75 19.25V7.5C3.75 6.25736 4.75736 5.25 6 5.25H18C19.2426 5.25 20.25 6.25736 20.25 7.5V14.5C20.25 15.7426 19.2426 16.75 18 16.75H7.5L6 17.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.15 9.7H15.85M8.15 12.8H13.15"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M6 17.75L3.75 19.25V7.5C3.75 6.25736 4.75736 5.25 6 5.25H18C19.2426 5.25 20.25 6.25736 20.25 7.5V14.5C20.25 15.7426 19.2426 16.75 18 16.75H7.5L6 17.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9.2" cy="11.25" r="0.75" fill="currentColor" />
        <circle cx="12" cy="11.25" r="0.75" fill="currentColor" />
        <circle cx="14.8" cy="11.25" r="0.75" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M6 17.75L3.75 19.25V7.5C3.75 6.25736 4.75736 5.25 6 5.25H18C19.2426 5.25 20.25 6.25736 20.25 7.5V14.5C20.25 15.7426 19.2426 16.75 18 16.75H7.5L6 17.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShareIcon() {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M9.75 14.25L14.25 9.75M14.25 9.75H9.5M14.25 9.75V14.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 5.75H17C18.2426 5.75 19.25 6.75736 19.25 8V16C19.25 17.2426 18.2426 18.25 17 18.25H7C5.75736 18.25 4.75 17.2426 4.75 16V8C4.75 6.75736 5.75736 5.75 7 5.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isViolet || isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M8.75 12.9L15.3 6.35M15.3 6.35H10.7M15.3 6.35V10.95"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.75 5.75H17.25C18.3546 5.75 19.25 6.64543 19.25 7.75V16.25C19.25 17.3546 18.3546 18.25 17.25 18.25H6.75C5.64543 18.25 4.75 17.3546 4.75 16.25V7.75C4.75 6.64543 5.64543 5.75 6.75 5.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M9.75 14.25L14.25 9.75M14.25 9.75H9.25M14.25 9.75V14.75"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 5.75H17C18.2426 5.75 19.25 6.75736 19.25 8V16C19.25 17.2426 18.2426 18.25 17 18.25H7C5.75736 18.25 4.75 17.2426 4.75 16V8C4.75 6.75736 5.75736 5.75 7 5.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M9.65 14.35L14.35 9.65M14.35 9.65H10.15M14.35 9.65V13.85"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.9 5.75H17.1C18.2874 5.75 19.25 6.71259 19.25 7.9V16.1C19.25 17.2874 18.2874 18.25 17.1 18.25H6.9C5.71259 18.25 4.75 17.2874 4.75 16.1V7.9C4.75 6.71259 5.71259 5.75 6.9 5.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M9.75 14.25L14.25 9.75M14.25 9.75H9.5M14.25 9.75V14.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 5.75H17C18.2426 5.75 19.25 6.75736 19.25 8V16C19.25 17.2426 18.2426 18.25 17 18.25H7C5.75736 18.25 4.75 17.2426 4.75 16V8C4.75 6.75736 5.75736 5.75 7 5.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M9.75 14.25L14.25 9.75M14.25 9.75H9.25M14.25 9.75V14.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 5.75H17C18.2426 5.75 19.25 6.75736 19.25 8V16C19.25 17.2426 18.2426 18.25 17 18.25H7C5.75736 18.25 4.75 17.2426 4.75 16V8C4.75 6.75736 5.75 5.75 7 5.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <circle cx="11" cy="11" r="5.25" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15.25 15.25L19 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SettingsIcon() {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M12 7.75C9.93 7.75 8.25 9.43 8.25 11.5C8.25 13.57 9.93 15.25 12 15.25C14.07 15.25 15.75 13.57 15.75 11.5C15.75 9.43 14.07 7.75 12 7.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M7.25 5.75L8.55 6.35M15.45 6.35L16.75 5.75M7.25 17.25L8.55 16.65M15.45 16.65L16.75 17.25M12 3.75V5.25M12 17.75V19.25M4.25 11.5H5.75M18.25 11.5H19.75"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isViolet || isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M12 8.75C10.2051 8.75 8.75 10.2051 8.75 12C8.75 13.7949 10.2051 15.25 12 15.25C13.7949 15.25 15.25 13.7949 15.25 12C15.25 10.2051 13.7949 8.75 12 8.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M19.25 12C19.25 11.45 19.2 10.92 19.1 10.4L21 8.8L19.2 5.7L16.8 6.4C16.03 5.8 15.16 5.35 14.2 5.1L13.7 2.75H10.3L9.8 5.1C8.84 5.35 7.97 5.8 7.2 6.4L4.8 5.7L3 8.8L4.9 10.4C4.8 10.92 4.75 11.45 4.75 12C4.75 12.55 4.8 13.08 4.9 13.6L3 15.2L4.8 18.3L7.2 17.6C7.97 18.2 8.84 18.65 9.8 18.9L10.3 21.25H13.7L14.2 18.9C15.16 18.65 16.03 18.2 16.8 17.6L19.2 18.3L21 15.2L19.1 13.6C19.2 13.08 19.25 12.55 19.25 12Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M12 8.75C10.2051 8.75 8.75 10.2051 8.75 12C8.75 13.7949 10.2051 15.25 12 15.25C13.7949 15.25 15.25 13.7949 15.25 12C15.25 10.2051 13.7949 8.75 12 8.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M19.25 12C19.25 11.45 19.2 10.92 19.1 10.4L21 8.8L19.2 5.7L16.8 6.4C16.03 5.8 15.16 5.35 14.2 5.1L13.7 2.75H10.3L9.8 5.1C8.84 5.35 7.97 5.8 7.2 6.4L4.8 5.7L3 8.8L4.9 10.4C4.8 10.92 4.75 11.45 4.75 12C4.75 12.55 4.8 13.08 4.9 13.6L3 15.2L4.8 18.3L7.2 17.6C7.97 18.2 8.84 18.65 9.8 18.9L10.3 21.25H13.7L14.2 18.9C15.16 18.65 16.03 18.2 16.8 17.6L19.2 18.3L21 15.2L19.1 13.6C19.2 13.08 19.25 12.55 19.25 12Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M12 8.75C10.2051 8.75 8.75 10.2051 8.75 12C8.75 13.7949 10.2051 15.25 12 15.25C13.7949 15.25 15.25 13.7949 15.25 12C15.25 10.2051 13.7949 8.75 12 8.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M6.75 12H4.75M19.25 12H17.25M12 4.75V6.75M12 17.25V19.25M16.95 7.05L15.55 8.45M8.45 15.55L7.05 16.95M16.95 16.95L15.55 15.55M8.45 8.45L7.05 7.05"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M12 8.75C10.2051 8.75 8.75 10.2051 8.75 12C8.75 13.7949 10.2051 15.25 12 15.25C13.7949 15.25 15.25 13.7949 15.25 12C15.25 10.2051 13.7949 8.75 12 8.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M12 4.75V6.5M12 17.5V19.25M6.9 7.1L8.15 8.35M15.85 15.65L17.1 16.9M6.75 16.9L8.05 15.6M15.95 8.4L17.25 7.1"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 8.75C10.2051 8.75 8.75 10.2051 8.75 12C8.75 13.7949 10.2051 15.25 12 15.25C13.7949 15.25 15.25 13.7949 15.25 12C15.25 10.2051 13.7949 8.75 12 8.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M19.25 12C19.25 11.45 19.2 10.92 19.1 10.4L21 8.8L19.2 5.7L16.8 6.4C16.03 5.8 15.16 5.35 14.2 5.1L13.7 2.75H10.3L9.8 5.1C8.84 5.35 7.97 5.8 7.2 6.4L4.8 5.7L3 8.8L4.9 10.4C4.8 10.92 4.75 11.45 4.75 12C4.75 12.55 4.8 13.08 4.9 13.6L3 15.2L4.8 18.3L7.2 17.6C7.97 18.2 8.84 18.65 9.8 18.9L10.3 21.25H13.7L14.2 18.9C15.16 18.65 16.03 18.2 16.8 17.6L19.2 18.3L21 15.2L19.1 13.6C19.2 13.08 19.25 12.55 19.25 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeSparkIcon({ className = "h-4 w-4" }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.3" />
        <path
          d="M12 4.75V6.75M12 17.25V19.25M19.25 12H17.25M6.75 12H4.75M17.13 6.87L15.72 8.28M8.28 15.72L6.87 17.13M17.13 17.13L15.72 15.72M8.28 8.28L6.87 6.87"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 3.75L13.65 8.35L18.25 10L13.65 11.65L12 16.25L10.35 11.65L5.75 10L10.35 8.35L12 3.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M7.25 13.5C7.25 9.77208 10.2721 6.75 14 6.75C14 10.4779 10.9779 13.5 7.25 13.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.75 16.75C9.75 14.4028 11.6528 12.5 14 12.5C14 14.8472 12.0972 16.75 9.75 16.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 4.5L14.15 9.85L19.5 12L14.15 14.15L12 19.5L9.85 14.15L4.5 12L9.85 9.85L12 4.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 4.75L14.45 9.55L19.25 12L14.45 14.45L12 19.25L9.55 14.45L4.75 12L9.55 9.55L12 4.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 7.1C12.7 6.2 13.65 5.75 14.5 5.75C16.05 5.75 17.1 6.98 17.1 8.28C17.1 10.33 14.61 11.7 12 14.02C9.39 11.7 6.9 10.33 6.9 8.28C6.9 6.98 7.95 5.75 9.5 5.75C10.35 5.75 11.3 6.2 12 7.1Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 4.5L13.8 8.2L17.5 10L13.8 11.8L12 15.5L10.2 11.8L6.5 10L10.2 8.2L12 4.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeTagIcon({ className = "h-3.5 w-3.5" }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 5.25C13.6 7.65 16.15 9.2 18.95 9.4C18.95 13.95 15.9 18.1 12 19.25C8.1 18.1 5.05 13.95 5.05 9.4C7.85 9.2 10.4 7.65 12 5.25Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M6.5 10.5L12 5L17.5 10.5L12 16L6.5 10.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M7.75 14.75C7.75 10.884 10.884 7.75 14.75 7.75C14.75 11.616 11.616 14.75 7.75 14.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M7 12L12 7L17 12L12 17L7 12Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 6.5C14.15 6.5 15.9 8.25 15.9 10.4C15.9 13.35 12 16.85 12 16.85C12 16.85 8.1 13.35 8.1 10.4C8.1 8.25 9.85 6.5 12 6.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 5.75L14 10L18.25 12L14 14L12 18.25L10 14L5.75 12L10 10L12 5.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeBadgeIcon({ className = "h-4 w-4" }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 5.25L14 9.25L18.4 9.9L15.2 13L15.95 17.35L12 15.2L8.05 17.35L8.8 13L5.6 9.9L10 9.25L12 5.25Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M8 8L16 8L16 16L8 16Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M6.25 6.25H8.25M15.75 6.25H17.75M6.25 17.75H8.25M15.75 17.75H17.75"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 19C16.1421 19 19.5 15.6421 19.5 11.5C15.3579 11.5 12 14.8579 12 19Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M12 18.75V7.75"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 4.75L13.9 8.6L18.15 9.2L15.1 12.2L15.8 16.45L12 14.45L8.2 16.45L8.9 12.2L5.85 9.2L10.1 8.6L12 4.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 5.25L17.25 8.25V15.75L12 18.75L6.75 15.75V8.25L12 5.25Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 5.6L13.7 8.95L17.4 9.5L14.7 12.15L15.35 15.8L12 14L8.65 15.8L9.3 12.15L6.6 9.5L10.3 8.95L12 5.6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M7.75 10.25L12 5.75L16.25 10.25L12 14.75L7.75 10.25Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeOrbIcon({ className = "h-4 w-4" }) {
  const { isSun, isViolet, isMeadow, isPrism, isBlue, isPink } = useThemeKind();

  if (isSun) {
    return <span className={`${className} block rounded-full bg-current opacity-80`} />;
  }

  if (isViolet) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 4.75V7M12 17V19.25M4.75 12H7M17 12H19.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (isMeadow) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M8.25 15.75C8.25 12.1601 11.1601 9.25 14.75 9.25C14.75 12.8399 11.8399 15.75 8.25 15.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  if (isPrism) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 6L13.75 10.25L18 12L13.75 13.75L12 18L10.25 13.75L6 12L10.25 10.25L12 6Z"
          fill="currentColor"
          opacity="0.22"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }

  if (isBlue) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M6.5 12H17.5M12 6.5V17.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (isPink) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="3.75" fill="currentColor" opacity="0.22" />
        <path
          d="M12 7.5C14.2 7.5 16 9.3 16 11.5C16 14.45 12 16.85 12 16.85C12 16.85 8 14.45 8 11.5C8 9.3 9.8 7.5 12 7.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
