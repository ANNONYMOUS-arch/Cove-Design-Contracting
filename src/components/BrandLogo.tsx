interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  variant = 'light',
  showWordmark = true,
  size = 'md',
}: BrandLogoProps) {
  const iconDimensions =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';

  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#0B1526]';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="4" fill="#0B1526" />
        <rect
          x="5"
          y="5"
          width="54"
          height="54"
          rx="2"
          stroke="#C59B4F"
          strokeWidth="2.5"
        />
        <path
          d="M25 22H18C15.7909 22 14 23.7909 14 26V38C14 40.2091 15.7909 42 18 42H25"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="square"
        />
        <path
          d="M29 22H35C38.866 22 42 25.134 42 29V35C42 38.866 38.866 42 35 42H29V22Z"
          stroke="#C59B4F"
          strokeWidth="3.2"
          strokeLinejoin="miter"
        />
        <path
          d="M51 22H47C45.3431 22 44 23.3431 44 25V39C44 40.6569 45.3431 42 47 42H51"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="square"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${titleColor}`}
        >
          Cove Design &amp; Contracting
        </span>
      )}
    </span>
  );
}
