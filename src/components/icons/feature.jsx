// Line icons drawn on one 24px grid with the same stroke, so they read as a set.
const Svg = ({ children, size = 28, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const paths = {
  // computer vision: detection box around an eye
  vision: (
    <>
      <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
      <path d="M6.5 12s2-3.5 5.5-3.5 5.5 3.5 5.5 3.5-2 3.5-5.5 3.5S6.5 12 6.5 12Z" />
      <circle cx="12" cy="12" r="1.6" />
    </>
  ),
  // GIS: folded map with a pin
  map: (
    <>
      <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z" />
      <path d="M9 4v14M15 6v4" />
      <path d="M17.5 12.2c0 1.8-2.5 4.3-2.5 4.3s-2.5-2.5-2.5-4.3a2.5 2.5 0 0 1 5 0Z" />
    </>
  ),
  // full-stack web: browser window with code brackets
  code: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18" />
      <path d="m10 12-2 2 2 2M14 12l2 2-2 2" />
    </>
  ),
  // cloud with connected IoT nodes
  cloud: (
    <>
      <path d="M7 15a4 4 0 0 1-.6-7.96A5 5 0 0 1 16 6.5a3.75 3.75 0 0 1 1 7.36" />
      <path d="M8 21v-3M12 21v-5M16 21v-3" />
      <path d="M8 18h8" />
    </>
  ),
  // vehicle counting: car crossing a counting line
  car: (
    <>
      <path d="M5 16V12.5L7 8h10l2 4.5V16" />
      <path d="M4 16h16v2.5H4z" />
      <circle cx="7.5" cy="13.5" r=".9" />
      <circle cx="16.5" cy="13.5" r=".9" />
      <path d="M12 2v3M12 20.5V22" strokeDasharray="1.5 1.5" />
    </>
  ),
  // parking survey
  parking: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="3" />
      <path d="M10 17V7h3a3 3 0 0 1 0 6h-3" />
    </>
  ),
  // knowledge graph
  graph: (
    <>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="7" r="2.2" />
      <circle cx="12" cy="18" r="2.2" />
      <circle cx="12" cy="11" r="1.6" />
      <path d="M7.9 7.1 10.6 10M16.1 8.1l-2.7 2.1M12 12.6v3.2" />
    </>
  ),
  // distributed pipeline: queue feeding workers
  pipeline: (
    <>
      <rect x="3" y="9" width="5" height="6" rx="1" />
      <rect x="16" y="3.5" width="5" height="5" rx="1" />
      <rect x="16" y="9.5" width="5" height="5" rx="1" />
      <rect x="16" y="15.5" width="5" height="5" rx="1" />
      <path d="M8 12h4M12 6v12M12 6h4M12 12h4M12 18h4" />
    </>
  ),
  // multi-agent routing
  agents: (
    <>
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="17" cy="17" r="2" />
      <path d="M6.6 16.8C9 12 13 14 15 9.5 16 7.4 16.8 6.6 17.2 6.4" strokeDasharray="2 2" />
      <path d="M7 18h8" />
    </>
  ),
  // contacts / productivity
  contacts: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <circle cx="12" cy="10" r="2.6" />
      <path d="M7.5 17a4.5 4.5 0 0 1 9 0" />
      <path d="M2.5 7h3M2.5 12h3M2.5 17h3" />
    </>
  ),
  // LLM + knowledge graph: spark beside linked nodes
  llm: (
    <>
      <path d="M7 3.5 8.1 6.4 11 7.5 8.1 8.6 7 11.5 5.9 8.6 3 7.5l2.9-1.1L7 3.5Z" />
      <circle cx="17" cy="7" r="2" />
      <circle cx="18" cy="17" r="2" />
      <circle cx="9" cy="18" r="2" />
      <path d="M17.3 9 17.7 15M16 17.3h-5M10.4 16.6l5.2-8" />
    </>
  ),
  // assembly line: two meshing gears
  gears: (
    <>
      <circle cx="9" cy="10" r="2.2" />
      <path d="M9 4.5v1.6M9 13.9v1.6M3.5 10h1.6M12.9 10h1.6M5.1 6.1l1.1 1.1M11.8 12.8l1.1 1.1M5.1 13.9l1.1-1.1M11.8 7.2l1.1-1.1" />
      <circle cx="9" cy="10" r="4" />
      <circle cx="17" cy="16.5" r="3" />
      <circle cx="17" cy="16.5" r="1.1" />
      <path d="M17 12.3v1.2M17 19.5v1.2M12.8 16.5H14M20 16.5h1.2" />
    </>
  ),
  // epidemic simulation
  virus: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2" />
      <circle cx="10.5" cy="11" r=".8" />
      <circle cx="13.5" cy="13.2" r=".8" />
    </>
  ),
  // recommender: film frame with a star
  film: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4" />
      <path d="m12 9.2.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 11.3l2-.3.9-1.8Z" />
    </>
  ),
  // education
  grad: (
    <>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Z" />
      <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11" />
      <path d="M21.5 9v5.5" />
    </>
  ),
  school: (
    <>
      <path d="M3 10 12 5l9 5" />
      <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" />
      <path d="M3 20h18" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </>
  ),
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 4M17 6h2.5a2.5 2.5 0 0 1-2.6 4" />
      <path d="M12 14v3M8.5 20h7M9.5 17h5v3h-5z" />
    </>
  ),
  language: (
    <>
      <path d="M4 5h9M8.5 3v2M6 5c.6 3 2.6 5.5 5 6.8M11 5c-.6 3-3 6-6 7.5" />
      <path d="M12.5 20l3.5-8.5 3.5 8.5M13.7 17.2h4.6" />
    </>
  ),
  football: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m12 7.8 3.2 2.3-1.2 3.8h-4l-1.2-3.8L12 7.8Z" />
      <path d="M12 3.5v4.3M15.2 10.1l4.1-1.4M14 13.9l2.5 3.5M10 13.9l-2.5 3.5M8.8 10.1 4.7 8.7" />
    </>
  ),
  mountain: (
    <>
      <path d="m3 19 6.5-11 4 6.5 2-3L21 19H3Z" />
      <path d="m8 10.5 1.5 1.5 1.5-1.5" />
    </>
  ),
};

export const FeatureIcon = ({ name, size, className }) => (
  <Svg size={size} className={className}>
    {paths[name]}
  </Svg>
);
