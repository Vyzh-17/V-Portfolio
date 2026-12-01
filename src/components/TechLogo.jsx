import React from "react";

/**
 * Crisp inline SVG brand logos & CS concept marks for the Technical Stack matrix.
 * Inline SVGs ensure zero broken external assets and sharp retina rendering.
 */
export default function TechLogo({ name }) {
  const key = name.toLowerCase();

  switch (key) {
    case "java":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M8.5 17.5c3.5.9 7.8.4 7.8-.7 0-.5-.8-.8-1.5-1m-5.7-.9c2.7.6 5.9.3 5.9-.5M7 12.6c4.2.9 9.5.3 9.5-.8 0-.4-.6-.7-1.4-.9"
            fill="none"
            stroke="#f89820"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M12.5 3.5c1.5 1.8-1.8 3.2-.3 5M15.2 4.5c1 1.3-1.2 2.3-.2 3.6"
            fill="none"
            stroke="#5382a1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6 19.8c3.8 1.2 9.2 1 12.2-.3"
            fill="none"
            stroke="#5382a1"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "c++":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <polygon
            points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
            fill="#00599c"
            fillOpacity="0.22"
            stroke="#659ad2"
            strokeWidth="1.6"
          />
          <path
            d="M10.8 9.2a3.3 3.3 0 1 0 0 5.6M13.8 12h2.4M15 10.8v2.4M17.4 12h2.2M18.5 10.9v2.2"
            fill="none"
            stroke="#9cc5f0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "python":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M11.9 3c-3.5 0-3.3 1.5-3.3 1.5v2.2h3.4v.8H6.8S4 7.2 4 11.4c0 4.2 2.4 4.1 2.4 4.1h1.5v-2s-.1-2.4 2.4-2.4h3.9s2.2 0 2.2-2.1V5.2S16.7 3 11.9 3Z"
            fill="#4b8bbe"
          />
          <path
            d="M12.1 21c3.5 0 3.3-1.5 3.3-1.5v-2.2H12v-.8h5.2s2.8.3 2.8-3.9c0-4.2-2.4-4.1-2.4-4.1h-1.5v2s.1 2.4-2.4 2.4H9.8s-2.2 0-2.2 2.1v3.8S7.3 21 12.1 21Z"
            fill="#ffd43b"
          />
          <circle cx="10" cy="5.2" r="0.8" fill="#0e151a" />
          <circle cx="14" cy="18.8" r="0.8" fill="#0e151a" />
        </svg>
      );

    case "javascript":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#f7df1e" />
          <path
            d="M10.5 11.5v5.1c0 1.4-.7 2-1.8 2-.8 0-1.4-.3-1.8-.9M17.6 12.4c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 .9.7 1.2 1.8 1.6 1.2.4 2 .9 2 2.1 0 1.3-1 2.1-2.5 2.1-1.2 0-2.1-.4-2.6-1.2"
            fill="none"
            stroke="#111"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );

    case "go":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M10.5 9.2a4.3 4.3 0 1 0 0 5.6h-2.4M17.3 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"
            fill="none"
            stroke="#00add8"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M2.5 11h2.5M2 13.5h2.2" stroke="#00add8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "react.js":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61dafb" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="#61dafb" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            fill="none"
            stroke="#61dafb"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            fill="none"
            stroke="#61dafb"
            strokeWidth="1.4"
          />
        </svg>
      );

    case "html5":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5Z" fill="#e34f26" />
          <path
            d="M15.6 7.5H8.5l.3 3.5h6.5l-.4 4.3-2.9.9-2.9-.9-.2-2"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "css3":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5Z" fill="#264de4" />
          <path
            d="M8.2 7.5h7.6l-.3 3.4H9.4l.1 1.4h5.8l-.4 3.4-2.9.9-2.9-.9-.2-1.8"
            fill="none"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind css":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1Z"
            fill="#38bdf8"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="16" rx="4" fill="#7952b3" />
          <path
            d="M9 8h3.4c1.3 0 2.1.6 2.1 1.7 0 .8-.5 1.4-1.2 1.6.9.2 1.5.9 1.5 1.9 0 1.2-.9 2-2.4 2H9V8Z"
            fill="none"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9.3 11.4h3.2" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );

    case "figma":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 3.5h3v5.5H9a2.75 2.75 0 0 1 0-5.5Z" fill="#f24e1e" />
          <path d="M12 3.5h3a2.75 2.75 0 0 1 0 5.5h-3V3.5Z" fill="#ff7262" />
          <path d="M9 9h3v5.5H9A2.75 2.75 0 0 1 9 9Z" fill="#a259ff" />
          <circle cx="14.75" cy="11.75" r="2.75" fill="#1abcfe" />
          <path d="M9 14.5h3v2.75A2.75 2.75 0 1 1 9 14.5Z" fill="#0acf83" />
        </svg>
      );

    case "node.js":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <polygon
            points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
            fill="#5fa04e"
            fillOpacity="0.22"
            stroke="#68a063"
            strokeWidth="1.6"
          />
          <path
            d="M9.2 15.2V8.8l5.6 6.4V8.8"
            fill="none"
            stroke="#8cc84b"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "php":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="5.8" fill="#777bb4" />
          <path
            d="M6.4 14.2V9.8h1.8c.9 0 1.4.4 1.4 1.2s-.5 1.2-1.4 1.2H6.4M10.9 14.2V8.5M10.9 10.6h1.6c.7 0 1.1.4 1.1 1.2v2.4M14.9 14.2V9.8h1.8c.9 0 1.4.4 1.4 1.2s-.5 1.2-1.4 1.2h-1.8"
            fill="none"
            stroke="#fff"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "flask":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M9.5 3.5h5M10.5 3.5v4.8L5.4 17.5a2 2 0 0 0 1.7 3h9.8a2 2 0 0 0 1.7-3l-5.1-9.2V3.5"
            fill="none"
            stroke="#dce5df"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.4 15.2h9.2" stroke="#c5d5b8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "mysql":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.6" fill="none" stroke="#00758f" strokeWidth="1.6" />
          <path
            d="M5 6.5v5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-5M5 11.5v5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-5"
            fill="none"
            stroke="#f29111"
            strokeWidth="1.6"
          />
        </svg>
      );

    case "mongodb":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.8c2.6 3 4.2 6.1 4.2 9.4 0 3.2-1.6 5.8-4.2 7.8-2.6-2-4.2-4.6-4.2-7.8 0-3.3 1.6-6.4 4.2-9.4Z"
            fill="#47a248"
          />
          <path d="M12 7v14" stroke="#b9e3b5" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case "git":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <rect
            x="5.2"
            y="5.2"
            width="13.6"
            height="13.6"
            rx="2.4"
            transform="rotate(45 12 12)"
            fill="#f05032"
          />
          <circle cx="12" cy="8.5" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.5" r="1.4" fill="#fff" />
          <circle cx="15.2" cy="12" r="1.4" fill="#fff" />
          <path d="M12 9.8v4.4M12 10.6l2.4 1.2" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );

    case "github":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"
            fill="#f0eee8"
          />
        </svg>
      );

    case "linux":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="3"
            fill="#1f2c33"
            stroke="#f5c242"
            strokeWidth="1.4"
          />
          <path
            d="M7 10l3 2.5L7 15M12 15h4.5"
            fill="none"
            stroke="#f5c242"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "aws (basics)":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6.5 12.2a3.5 3.5 0 0 1 1-6.8 4.4 4.4 0 0 1 8.4-.7 3.4 3.4 0 0 1 1.3 6.6"
            fill="none"
            stroke="#e8edf0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M5.5 16.2c3.8 2.3 9.2 2.3 13 0M16.5 15.6l2.3.5-.8 2.2"
            fill="none"
            stroke="#ff9900"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "oop":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="4.5" width="7.5" height="7.5" rx="1.5" fill="none" stroke="#c5d5b8" strokeWidth="1.5" />
          <rect x="13" y="12" width="7.5" height="7.5" rx="1.5" fill="none" stroke="#8cb6c9" strokeWidth="1.5" />
          <path d="M11 8.2h4.8v3.8" fill="none" stroke="#c5d5b8" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "dbms":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="6.8" ry="2.4" fill="none" stroke="#c5d5b8" strokeWidth="1.5" />
          <path
            d="M5.2 6v6c0 1.3 3 2.4 6.8 2.4s6.8-1.1 6.8-2.4V6M5.2 12v5.5c0 1.3 3 2.4 6.8 2.4s6.8-1.1 6.8-2.4V12"
            fill="none"
            stroke="#c5d5b8"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "dsa":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.2" fill="#c5d5b8" />
          <circle cx="6.5" cy="17.5" r="2.2" fill="#8cb6c9" />
          <circle cx="17.5" cy="17.5" r="2.2" fill="#8cb6c9" />
          <path d="M10.7 7.3L7.5 15.5M13.3 7.3l3.2 8.2" stroke="#dce5dc" strokeWidth="1.4" />
        </svg>
      );

    case "computer networks":
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="5" r="2.2" fill="#c5d5b8" />
          <circle cx="5" cy="17.5" r="2.2" fill="#8cb6c9" />
          <circle cx="19" cy="17.5" r="2.2" fill="#8cb6c9" />
          <circle cx="12" cy="13" r="1.8" fill="#f0eee8" />
          <path
            d="M12 7.2v4M10.4 14l-3.8 2.5M13.6 14l3.8 2.5M7.2 17.5h9.6"
            stroke="#a9bbb3"
            strokeWidth="1.35"
          />
        </svg>
      );

    default:
      return (
        <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="7" fill="none" stroke="#c5d5b8" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.2" fill="#c5d5b8" />
        </svg>
      );
  }
}
