const AppStoreIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M13.25 6.75 9 14" />
    <path d="m10.75 6.75 5 8.75" />
    <path d="M6.5 14H12" />
    <path d="M15.25 14h2.25" />
    <path d="m8 15.75-.5.85" />
  </svg>
);

export default AppStoreIcon;
