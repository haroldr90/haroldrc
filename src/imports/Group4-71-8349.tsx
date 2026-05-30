import imgImage1 from "figma:asset/ba2bd2a7db56d0cb5855ada19b42556ee5d76d9c.png";
import imgImage2 from "figma:asset/55d4a9d813ad01210aac31945cddf6b68fd5cf11.png";

export default function Group() {
  return (
    <div className="pointer-events-none relative size-full">
      <div className="absolute h-[551px] left-0 rounded-[12px] top-0 w-[1693px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[12px] size-full" src={imgImage1} />
        <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[12px]" />
      </div>
      <div className="absolute h-[944px] left-0 rounded-[12px] top-[551px] w-[1693px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[12px] size-full" src={imgImage2} />
        <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[12px]" />
      </div>
    </div>
  );
}