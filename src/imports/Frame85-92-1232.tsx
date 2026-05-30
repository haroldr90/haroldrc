import svgPaths from "./svg-hcprgmh86o";

function Logo() {
  return (
    <div className="absolute h-[185px] left-[373px] top-[705px] w-[262px]" data-name="Logo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 262 185">
        <g id="Logo">
          <path d={svgPaths.p140cba00} fill="var(--fill-0, #DD571B)" id="Vector" />
          <path d={svgPaths.p547bf00} fill="var(--fill-0, #231F20)" id="Vector_2" />
          <path d={svgPaths.p2494c700} fill="var(--fill-0, #231F20)" id="Vector_3" />
          <path d={svgPaths.p1096fc00} fill="var(--fill-0, #121212)" id="Vector_4" />
          <path d={svgPaths.p2aa75800} fill="var(--fill-0, #121212)" id="Vector_5" />
          <path d={svgPaths.p18656270} fill="var(--fill-0, #121212)" id="Vector_6" />
          <path d={svgPaths.p3b93e600} fill="var(--fill-0, #121212)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#f3f1eb] relative size-full">
      <Logo />
    </div>
  );
}