import {
  FileText,
  GitBranch,
  Layers,
  LayoutTemplate,
  MousePointerClick,
  Network,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";

const iconProps = {
  "aria-hidden": true as const,
  className: "size-4 shrink-0 md:size-[18px]",
};

const brandIcons: Record<string, () => ReactNode> = {
  "React.js": () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </svg>
  ),
  JavaScript: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
      <path
        d="M10.7 17.5c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.5.6.8.6.5 0 .7-.2.7-.9v-5.2h1.5v5.1zm5.8.2c0 1.3-.9 2-2.4 2-1.2 0-2-.5-2.5-1.4l1.2-.7c.3.5.7.8 1.3.8.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.2.9-2 2.2-2 1 0 1.7.4 2.2 1.2l-1.2.7c-.2-.4-.5-.6-1-.6-.4 0-.7.2-.7.6 0 .4.3.6 1 .9l.4.2c1.3.5 2 1.1 2 2.5z"
        fill="#1A1A1A"
      />
    </svg>
  ),
  HTML: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#E34F26" />
      <path d="M12 3.6v16.7l5.9-1.6L19.2 3.6H12z" fill="#EF652A" />
      <path
        d="M6.8 6.5h10.4l-.3 2.3H9.3l.2 2.3h7.2l-.6 6.2-4.1 1.2-4.1-1.2-.3-3h2.3l.2 1.4 1.9.5 1.9-.5.2-2.4H7.4l-.6-6.8z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  CSS: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#1572B6" />
      <path d="M12 3.6v16.7l5.9-1.6L19.2 3.6H12z" fill="#33A9DC" />
      <path
        d="M6.9 6.5h10.2l-.3 2.3H9.5l.2 2.2h6.9l-.6 6.3-4 1.1-4-1.1-.3-3h2.3l.1 1.4 1.9.5 1.9-.5.2-2.4H7.7l-.2-2.3h6.4l.2-2.2H7.1l-.2-2.3z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  jQuery: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <path d="M4.5 11.5c1.5 5.2 6.8 8.3 12 7" stroke="#0769AD" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M8.5 8.5c1.2 4 5.2 6.4 9.3 5.4" stroke="#0769AD" strokeWidth="2" strokeLinecap="round" />
      <path d="M12.5 5.5c.9 2.8 3.6 4.5 6.5 3.8" stroke="#0769AD" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ),
  "Tailwind CSS": () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z"
        fill="#06B6D4"
      />
    </svg>
  ),
  "shadcn/ui": () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <line x1="18.5" y1="11.5" x2="11.5" y2="18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="18" y1="4.5" x2="4.5" y2="18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
  Java: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <path d="M9.5 18.5c2.2.8 5.8.7 7.6-.2" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.5 16.2c2.8.9 7.2.8 9.2-.2" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 12.2c0-1.6 6-1.6 6 0 0 1.4-1.3 2.8-3 2.8s-3-1.4-3-2.8z" stroke="#5382A1" strokeWidth="1.6" />
      <path d="M15 11.7h1.5a1.5 1.5 0 0 1 0 3H15" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M11 8.5c-.8-1 .8-2 .2-3.5M14 8.5c-.8-1 .8-2 .2-3.5" stroke="#EA2D2E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "Spring Boot": () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M12 2L20.7 7v10L12 22l-8.7-5V7L12 2z" fill="#6DB33F" />
      <path d="M12 7v4.5M8.8 9.2a4.6 4.6 0 1 0 6.4 0" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  ),
  "Node.js": () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M12 2l8.5 4.9v10.2L12 22l-8.5-4.9V6.9L12 2z" fill="#5FA04E" />
      <path d="M12 6.5l4.8 2.8v5.4L12 17.5l-4.8-2.8V9.3L12 6.5z" fill="#FFFFFF" opacity="0.22" />
      <path d="M9.5 14.2V9.8l5 4.4V9.8" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  "Express.js": () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <path d="M3.5 12h7.5M3.5 12c0-2.5 1.7-4.3 3.9-4.3 2.1 0 3.6 1.7 3.6 4.3m-7.5 0c0 2.6 1.6 4.3 3.9 4.3 1.4 0 2.6-.6 3.2-1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 8l6 8M20 8l-6 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  NestJS: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M12 2.5l8 4v6.2c0 4.6-3.4 7.7-8 8.8-4.6-1.1-8-4.2-8-8.8V6.5l8-4z" fill="#E0234E" />
      <path d="M8.5 15.5V8.8l7 6.7V8.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  Prisma: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <path d="M12.6 3.2L4.2 17.6a1.1 1.1 0 0 0 .5 1.5l6.8 2.6a1.4 1.4 0 0 0 1.9-1.7L13.5 3.6a.6.6 0 0 0-.9-.4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12.8 4.2l6.9 12.6a1 1 0 0 1-.4 1.4l-5.8 3.2" stroke="#5A67D8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "REST API Integration": () => <Network {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  "JWT Auth": () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="#D63AFF" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.2" fill="#00B9F1" />
    </svg>
  ),
  MySQL: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="#4479A1" strokeWidth="1.7" />
      <path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" stroke="#4479A1" strokeWidth="1.7" />
      <path d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6" stroke="#F29111" strokeWidth="1.7" />
    </svg>
  ),
  PostgreSQL: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <path
        d="M7 9.5C5.5 7 7 4 10 4.5c1 .2 1.7.8 2 1.4.3-.6 1-1.2 2-1.4 3-.5 4.5 2.5 3 5-.6 1-1.2 3-1.2 5.2 0 2.5-1.3 4.3-3.8 4.3-1.4 0-2-.5-2-1.3V13"
        stroke="#336791"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.8" cy="8.5" r="0.9" fill="#336791" />
      <circle cx="14.2" cy="8.5" r="0.9" fill="#336791" />
      <path d="M12 13.5c-1.5 0-2.8 1.2-2.8 3.2 0 1.5.7 2.8 2.8 2.8" stroke="#336791" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Redis: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M12 4l8 3.5-8 3.5-8-3.5L12 4z" fill="#DC382D" />
      <path d="M4 12l8 3.5 8-3.5v2.6L12 18.1 4 14.6V12z" fill="#DC382D" opacity="0.85" />
      <path d="M4 16.5l8 3.5 8-3.5v2.3L12 22.3 4 18.8v-2.3z" fill="#DC382D" opacity="0.7" />
    </svg>
  ),
  Docker: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <rect x="6" y="7.5" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="9.6" y="7.5" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="9.6" y="4.2" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="13.2" y="7.5" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="2.4" y="10.8" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="6" y="10.8" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="9.6" y="10.8" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="13.2" y="10.8" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
      <path d="M2 14.2h17.2c1.2 0 2.3-.7 2.8-1.6-.6-.4-1.5-.5-2.2-.2-.2-.9-.9-1.5-1.6-1.8-.4.8-.4 1.8.1 2.5H2c0 3.7 3 6.2 7.5 6.2 5.4 0 9.6-2.4 11-5.1" fill="#2496ED" />
    </svg>
  ),
  Figma: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6z" fill="#F24E1E" />
      <path d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" fill="#FF7262" />
      <path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" fill="#A259FF" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83" />
    </svg>
  ),
  Sketch: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M6.5 4h11l4 5.5L12 20.5 2.5 9.5 6.5 4z" fill="#FDB300" />
      <path d="M6.5 4L2.5 9.5h19L17.5 4h-11z" fill="#FDAD00" />
      <path d="M7.5 9.5L12 20.5 16.5 9.5h-9z" fill="#FDD231" />
      <path d="M12 4l-4.5 5.5h9L12 4z" fill="#FEEEB7" />
    </svg>
  ),
  Canva: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <circle cx="12" cy="12" r="10" fill="#00C4CC" />
      <path
        d="M15.4 14.5c-.6 1-1.7 1.7-3 1.7-2.2 0-3.7-1.6-3.7-4 0-2.7 1.8-4.5 4.2-4.5 1.3 0 2.3.6 2.7 1.5l-1.4.8c-.2-.5-.7-.8-1.3-.8-1.4 0-2.4 1.1-2.4 2.9 0 1.6.9 2.6 2.1 2.6.8 0 1.4-.4 1.7-1l1.1.8z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  Framer: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M5 3h14v6h-7L5 3z" fill="currentColor" />
      <path d="M5 9h7l7 6H5V9z" fill="currentColor" opacity="0.85" />
      <path d="M5 15h7v6l-7-6z" fill="currentColor" opacity="0.7" />
    </svg>
  ),
  InVision: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#FF3366" />
      <circle cx="8" cy="8" r="1.3" fill="#FFFFFF" />
      <path d="M6.8 11h2.4v6.5H6.8V11zm4.4 0h2.2v1c.5-.7 1.2-1.2 2.2-1.2 1.6 0 2.6 1 2.6 2.8v3.9h-2.3v-3.4c0-.9-.4-1.4-1.2-1.4-.8 0-1.3.5-1.3 1.4v3.4h-2.2V11z" fill="#FFFFFF" />
    </svg>
  ),
  Wireframing: () => <LayoutTemplate {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  Prototyping: () => <Layers {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  "Interaction Design": () => <MousePointerClick {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  Zapier: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <circle cx="12" cy="12" r="2.2" fill="#FF4A00" />
      <path
        d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5"
        stroke="#FF4A00"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  ),
  HubSpot: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <circle cx="13.5" cy="12" r="4" stroke="#FF7A59" strokeWidth="2.2" />
      <path d="M13.5 8V5M16.5 14.5l3 2M10.2 14.2L6.5 16.8" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" />
      <circle cx="13.5" cy="4.2" r="1.8" fill="#FF7A59" />
      <circle cx="19.8" cy="16.8" r="1.8" fill="#FF7A59" />
      <circle cx="5.2" cy="17.5" r="2.3" stroke="#FF7A59" strokeWidth="1.9" />
    </svg>
  ),
  "BPMN 2.0": () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <circle cx="4.5" cy="12" r="2.2" stroke="#7FA881" strokeWidth="1.6" />
      <path d="M6.7 12H9.5" stroke="#7FA881" strokeWidth="1.5" />
      <path d="M12 8.5L15.5 12 12 15.5 8.5 12 12 8.5z" stroke="#7FA881" strokeWidth="1.6" />
      <path d="M15.5 12H17.5" stroke="#7FA881" strokeWidth="1.5" />
      <rect x="17.5" y="9.5" width="4.5" height="5" rx="1" stroke="#7FA881" strokeWidth="1.6" />
    </svg>
  ),
  Flowable: () => (
    <svg viewBox="0 0 24 24" fill="none" {...iconProps}>
      <path d="M5 7h8a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h10" stroke="#2E8BC0" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="5" cy="7" r="2" fill="#5BC0EB" />
      <circle cx="19" cy="19" r="2" fill="#5BC0EB" />
    </svg>
  ),
  "Process Mapping": () => <GitBranch {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  "Workflow Design": () => <Workflow {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  "Requirements Documentation": () => <FileText {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  "AI Model Training": () => <Sparkles {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
  Jest: () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path
        d="M12 3l3.2 4.5L19.5 6l-1.5 6.2c-.8 3.2-3.4 6.6-6 8.8-2.6-2.2-5.2-5.6-6-8.8L4.5 6l4.3 1.5L12 3z"
        fill="#C21325"
      />
      <circle cx="5.2" cy="5.5" r="1.4" fill="#C21325" />
      <circle cx="12" cy="2.8" r="1.4" fill="#C21325" />
      <circle cx="18.8" cy="5.5" r="1.4" fill="#C21325" />
      <circle cx="9.8" cy="12" r="1.1" fill="#FFFFFF" />
      <circle cx="14.2" cy="12" r="1.1" fill="#FFFFFF" />
    </svg>
  ),
  "Google Analytics": () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <rect x="15.5" y="4" width="4" height="16" rx="2" fill="#F9AB00" />
      <rect x="10" y="10" width="4" height="10" rx="2" fill="#E37400" />
      <circle cx="6.5" cy="18" r="2" fill="#E37400" />
    </svg>
  ),
  "Process Improvement": () => <TrendingUp {...iconProps} className="size-4 shrink-0 text-highlight md:size-[18px]" />,
};

export function SkillIcon({ name }: { name: string }) {
  const renderIcon = brandIcons[name];
  return renderIcon ? renderIcon() : null;
}
