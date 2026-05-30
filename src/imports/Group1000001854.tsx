import imgImage848 from "figma:asset/b10c9648579fcc1b8562ae417ce279dc2176e899.png";
import imgImage849 from "figma:asset/f1dbd8cd4f3a010e375a3c1b9ecd477e00f5f78b.png";

export default function Group() {
  return (
    <div className="pointer-events-none relative size-full">
      <div className="absolute h-[760px] left-0 rounded-[16px] top-0 w-[1597px]" data-name="image 848">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[16px] size-full" src={imgImage848} />
        <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[16px]" />
      </div>
      <div className="absolute h-[1025px] left-0 rounded-[16px] top-[760px] w-[1597px]" data-name="image 849">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[16px] size-full" src={imgImage849} />
        <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[16px]" />
      </div>
    </div>
  );
}