import { TechLogoKey } from "@/data/behindExperience";

export default function TechBrandLogo({
  logo,
  className = "h-5 w-5",
}: {
  logo: TechLogoKey;
  className?: string;
}) {
  switch (logo) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1F2421" />
          <path
            d="M8.5 16V8l8.8 10.5M15.5 8v5"
            stroke="#FAF6EE"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <g fill="none" stroke="#087EA4" strokeWidth="1.35">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(120 12 12)"
            />
          </g>
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#3178C6" />
          <text
            x="18.5"
            y="18.5"
            textAnchor="end"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#E8C63B" />
          <text
            x="18.5"
            y="18.5"
            textAnchor="end"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#1F2421"
          >
            JS
          </text>
        </svg>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon
            points="4,20 11.5,3.5 20,17"
            fill="none"
            stroke="#1F2421"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon
            points="7.8,14.5 11.5,7.2 15.2,13.2"
            fill="none"
            stroke="#C65D3B"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "draco":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            fill="none"
            stroke="#2E4F3E"
            strokeWidth="1.7"
          />
          <path
            d="M4 7.5L12 12l8-4.5M12 12v9"
            stroke="#C65D3B"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      );
    case "glsl":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="2"
            fill="#2E4F3E"
          />
          <path
            d="M5.5 14c2-4 4-4 6 0s4 4 7-1"
            fill="none"
            stroke="#F5EFE4"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "framer":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M5 3h14v6H12L5 3zm0 6h7l7 6H5V9zm0 6h7v6l-7-6z"
            fill="#1F2421"
          />
        </svg>
      );
    case "gsap":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#178738" />
          <path
            d="M7.5 14.5c2.2-5 5-5 9-3"
            fill="none"
            stroke="#FAF6EE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="11.5" r="1.5" fill="#FAF6EE" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.5 9.5C7.4 6.5 9.4 5 12.2 5c4 0 4.6 3 6.6 3.5 1.3.3 2.5-.2 3.2-1.5-.9 3-2.9 4.5-5.7 4.5-4 0-4.6-3-6.6-3.5-1.3-.3-2.5.2-3.2 1.5zm-4.5 6C2.9 12.5 4.9 11 7.7 11c4 0 4.6 3 6.6 3.5 1.3.3 2.5-.2 3.2-1.5-.9 3-2.9 4.5-5.7 4.5-4 0-4.6-3-6.6-3.5-1.3-.3-2.5.2-3.2 1.5z"
            fill="#0EA5E9"
          />
        </svg>
      );
    case "css":
    case "scss":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#B54B75" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fontFamily="monospace"
            fill="#FFFFFF"
          >
            SCSS
          </text>
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M17.5 3.5L21 5.2v13.6l-3.5 1.7-8.2-6.2-3.8 2.9L3.5 16V8l2-1.2 3.8 2.9 8.2-6.2z"
            fill="#007ACC"
          />
        </svg>
      );
    case "git":
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#1F2421" />
          <circle cx="9" cy="8.5" r="1.5" fill="#FAF6EE" />
          <circle cx="15" cy="10.5" r="1.5" fill="#C65D3B" />
          <circle cx="9" cy="15.5" r="1.5" fill="#FAF6EE" />
          <path
            d="M9 10v4M9 12c2.5 0 4.2-.6 5.2-1.2"
            stroke="#FAF6EE"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      );
  }
}
