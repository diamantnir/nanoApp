import {
  PlayIcon,
  SlidersHorizontalIcon,
  Volume2Icon,
  XIcon,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const products = [
  {
    name: "Matte Sponge",
    image: "https://c.animaapp.com/mqtfgz1ykUClr9/img/brush-1.svg",
    alt: "Brush",
    imageClassName: "h-[37px] w-[37px]",
  },
  {
    name: "Watch Spray",
    image: "https://c.animaapp.com/mqtfgz1ykUClr9/img/spray-1.png",
    alt: "Spray",
    imageClassName: "h-7 w-[38px]",
  },
  {
    name: "Leather Spray",
    image: "https://c.animaapp.com/mqtfgz1ykUClr9/img/spray-1-1.png",
    alt: "Spray",
    imageClassName: "h-7 w-[38px]",
  },
];

export const Tutorial = (): JSX.Element => {
  return (
    <main
      className="flex min-h-screen w-full items-center justify-center bg-[#fcfcfc] px-4 py-6"
      data-model-id="307:4763"
    >
      <Card className="w-full max-w-[375px] rounded-[24px] border-0 bg-[#0c1012] shadow-none">
        <CardContent className="relative p-0">
          <section className="flex min-h-[679px] flex-col px-3 pt-4 pb-4">
            <header className="relative flex items-center justify-center pt-4 pb-3">
              <h1 className="[font-family:'Oswald',Helvetica] text-center text-[28px] font-light leading-[31px] tracking-[0] text-white">
                Renew &amp; Protect
              </h1>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-10 w-10 rounded-full border border-white/80 bg-transparent p-0 text-white hover:bg-white/10 hover:text-white"
                aria-label="Close tutorial"
              >
                <XIcon className="h-[18px] w-[18px]" />
              </Button>
            </header>
            <section className="mt-2 flex flex-col">
              <div className="relative overflow-hidden rounded-[20px]">
                <img
                  className="h-[375px] w-full object-cover object-center"
                  alt="Rectangle"
                  src="https://c.animaapp.com/mqtfgz1ykUClr9/img/rectangle-6556.png"
                />
                <Button
                  type="button"
                  size="icon"
                  className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffffffb2] p-0 text-[#0c1012] hover:bg-white"
                  aria-label="PlayIcon tutorial"
                >
                  <PlayIcon className="h-[15px] w-[15px] fill-current" />
                </Button>
              </div>
              <div className="-mt-1 rounded-t-[40px] bg-[#0c1012] px-3 pt-3 pb-2">
                <div className="flex flex-col gap-3">
                  <img
                    className="h-0.5 w-full"
                    alt="Group"
                    src="https://c.animaapp.com/mqtfgz1ykUClr9/img/group-461.png"
                  />
                  <div className="flex items-center justify-between">
                    <p className="[font-family:'Poppins',Helvetica] text-xs font-normal leading-3 tracking-[0.50px] text-white/80">
                      00:34 / 01:12
                    </p>
                    <div className="flex items-center gap-4 text-white/55">
                      <Volume2Icon className="h-[18px] w-[18px]" />
                      <SlidersHorizontalIcon className="h-[18px] w-[18px]" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="pt-4 text-center">
              <h2 className="[font-family:'Roboto',Helvetica] text-base font-light leading-normal tracking-[0] text-[#e6e6e6]">
                Use the following products:
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {products.map((product) => (
                  <div
                    key={product.name}
                    className="flex h-[60px] flex-col items-center justify-start rounded-2xl bg-[#ffffff1a] px-1 pt-[5px] text-center"
                  >
                    <img
                      className={product.imageClassName}
                      alt={product.alt}
                      src={product.image}
                    />
                    <span className="[font-family:'Roboto',Helvetica] mt-[2px] text-[10px] font-normal leading-4 tracking-[0] text-white whitespace-nowrap">
                      {product.name}
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <footer className="mt-auto flex justify-center pt-10">
              <div className="h-[6.81px] w-[130.94px] rounded-[96.23px] bg-white opacity-[0.39]" />
            </footer>
          </section>
        </CardContent>
      </Card>
    </main>
  );
};
