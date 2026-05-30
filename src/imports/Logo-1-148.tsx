import svgPaths from "./svg-6abmwapqax";

export default function Logo({ className }: { className?: string }) {
  return (
    <div aria-label="Harold Logo" className={className || "relative size-[40px]"} data-name="Logo">
      <div className="absolute inset-[5px_14px_6px_5px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 29">
          <path d={svgPaths.p3ba39af0} fill="var(--fill-0, #2B2A2C)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[28px_4px_6px_30px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <circle cx="3" cy="3" fill="var(--fill-0, #2B2A2C)" id="Ellipse 1" r="3" />
        </svg>
      </div>
    </div>
  );
}