import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 7l4-4 4 4" />
      <path d="M7 3v13" />
      <path d="M10.5 13.5c-1.5-1.5-4.5-1.5-6 0" />
      <path d="M17 21l-4-4-4 4" />
      <path d="M17 3v13" />
      <path d="M13.5 13.5c1.5-1.5 4.5-1.5 6 0" />
    </svg>
  ),
};

    