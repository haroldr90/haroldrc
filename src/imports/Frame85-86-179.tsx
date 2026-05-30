import imgImage1 from "figma:asset/b4f129c9a08c79ae739e652a5fbc9569928c3cf5.png";
import imgImage2 from "figma:asset/7cd4a63162d427bd9ca6284e008ac09cbc7c51d3.png";

function Group() {
  return (
    <div className="absolute contents left-[-843px] size-[2648.373px] top-[-895px]">
      <div className="absolute flex items-center justify-center left-[-380.03px] size-[1241.77px] top-[290.91px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1959.171875" } as React.CSSProperties}>
        <div className="-rotate-45 flex-none">
          <div className="h-[765.031px] relative rounded-[12px] w-[991.098px]" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgImage1} />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[563.6px] size-[1241.77px] top-[-211.33px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1959.171875" } as React.CSSProperties}>
        <div className="-rotate-45 flex-none">
          <div className="h-[765.031px] relative rounded-[12px] w-[991.098px]" data-name="image 4">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgImage1} />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[-843px] size-[1141.621px] top-[-171.97px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1761.171875" } as React.CSSProperties}>
        <div className="-rotate-45 flex-none">
          <div className="h-[623.525px] relative rounded-[12px] w-[990.972px]" data-name="image 2">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgImage2} />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[100.64px] size-[1141.621px] top-[-674.21px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1761.171875" } as React.CSSProperties}>
        <div className="-rotate-45 flex-none">
          <div className="h-[623.525px] relative rounded-[12px] w-[990.972px]" data-name="image 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgImage2} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-gradient-to-b from-[#b4b4b4] relative size-full to-[#4e4e4e]">
      <Group />
    </div>
  );
}
