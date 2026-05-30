import imgP1Img31 from "figma:asset/bf677642f1c995cf5fa542bef78c6ee2518e28a1.png";
import imgP1Img11 from "figma:asset/7f42e85202aca776600f394314e5c575297d9e7a.png";
import imgP1Img41 from "figma:asset/31f7e0b0068e4e8e5bccbed8540da787a37ba9db.png";

export function HeroImageGroup() {
  return (
    <div className="relative w-full h-auto px-6 lg:px-0">
      <div className="relative w-full max-w-[1600px] mx-auto" style={{ paddingBottom: '42%' }}>
        <div className="absolute h-[80%] right-0 lg:right-[5%] rounded-[8px] top-[10%] w-[35%]" data-name="p1_img3 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgP1Img31} />
        </div>
        <div className="absolute h-[80%] left-0 lg:left-[5%] rounded-[8px] top-[10%] w-[35%]" data-name="p1_img1 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgP1Img11} />
        </div>
        <div className="absolute h-full left-1/2 -translate-x-1/2 rounded-[8px] shadow-[0px_16px_24px_0px_rgba(0,0,0,0.16)] top-0 w-[45%]" data-name="p1_img4 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgP1Img41} />
        </div>
      </div>
    </div>
  );
}