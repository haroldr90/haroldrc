import imgP1Img31 from "figma:asset/bf677642f1c995cf5fa542bef78c6ee2518e28a1.png";
import imgP1Img11 from "figma:asset/7f42e85202aca776600f394314e5c575297d9e7a.png";
import imgP1Img41 from "figma:asset/31f7e0b0068e4e8e5bccbed8540da787a37ba9db.png";

export default function Group() {
  return (
    <div className="relative size-full">
      <div className="absolute h-[540px] right-0 rounded-[8px] top-[67.5px] w-[864px]" data-name="p1_img3 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgP1Img31} />
      </div>
      <div className="absolute h-[540px] left-0 rounded-[8px] top-[67.5px] w-[864px]" data-name="p1_img1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgP1Img11} />
      </div>
      <div className="-translate-x-1/2 absolute h-[675px] left-[calc(50%+27px)] rounded-[8px] shadow-[0px_16px_24px_0px_rgba(0,0,0,0.16)] top-0 w-[1080px]" data-name="p1_img4 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgP1Img41} />
      </div>
    </div>
  );
}