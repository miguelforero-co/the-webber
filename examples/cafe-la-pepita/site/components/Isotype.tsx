/* Brand isotype — P=pepita, from brand/isotype.svg (single colour, currentColor). */
export default function Isotype({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Isotipo Café La Pepita"
      fill="currentColor"
    >
      <rect x="46" y="30" width="20" height="140" />
      <path
        fillRule="evenodd"
        d="M62 30 h42 a42 42 0 0 1 0 84 h-42 v-20 h40 a22 22 0 0 0 0 -44 h-40 Z M98 38 h12 v68 h-12 Z"
      />
    </svg>
  );
}
