import svgPaths from "./svg-x70be3qycw";

function IdsPantry() {
  return (
    <div className="absolute h-[130.019px] left-[71px] top-[724.7px] w-[633px]" data-name="ids pantry">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 633 130.019">
        <g id="ids pantry">
          <path d={svgPaths.p17238c00} fill="var(--fill-0, #FDF2E5)" id="Vector" />
          <path d={svgPaths.p3311d280} fill="var(--fill-0, #FDF2E5)" id="Vector_2" />
          <path d={svgPaths.p3a4f88c0} fill="var(--fill-0, #FDF2E5)" id="Vector_3" />
          <path d={svgPaths.p3d2c8a00} fill="var(--fill-0, #FDF2E5)" id="Vector_4" />
          <path d={svgPaths.p1771db80} fill="var(--fill-0, #FDF2E5)" id="Vector_5" />
          <path d={svgPaths.p3484cc80} fill="var(--fill-0, #FDF2E5)" id="Vector_6" />
          <path d={svgPaths.p1f9076a0} fill="var(--fill-0, #FDF2E5)" id="Vector_7" />
          <path d={svgPaths.p37a7ac00} fill="var(--fill-0, #FDF2E5)" id="Vector_8" />
          <path d={svgPaths.p12e7fc80} fill="var(--fill-0, #FDF2E5)" id="Vector_9" />
        </g>
      </svg>
    </div>
  );
}

function Carrot() {
  return (
    <div className="absolute h-[170px] left-[71px] top-[495px] w-[135px]" data-name="Carrot">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 135 170">
        <g clipPath="url(#clip0_68_706)" id="Carrot">
          <path d={svgPaths.p39bd6600} fill="var(--fill-0, #0AAD0A)" id="Union" />
          <path d={svgPaths.p2bc06300} fill="var(--fill-0, #FF7009)" id="Rectangle 2" />
        </g>
        <defs>
          <clipPath id="clip0_68_706">
            <rect fill="white" height="170" width="135" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#003d29] relative size-full">
      <IdsPantry />
      <Carrot />
    </div>
  );
}