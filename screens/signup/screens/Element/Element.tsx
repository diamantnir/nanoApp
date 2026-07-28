import { ChevronLeftIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const steps = [true, false, false, false, false, false];

const watches = [
  {
    name: "Deepsea White",
    brand: "ROLEX",
  },
  {
    name: "Day-Date Rose Gold",
    brand: "ROLEX",
  },
  {
    name: "Oyster Perpetual Green",
    brand: "ROLEX",
  },
  {
    name: "Daytona Gold",
    brand: "ROLEX",
  },
  {
    name: "Submariner Blue",
    brand: "ROLEX",
  },
  {
    name: "Submariner Black",
    brand: "ROLEX",
  },
];

export const Element = (): JSX.Element => {
  return (
    <main
      className="flex min-h-screen items-start justify-center bg-white p-2"
      data-model-id="133:110"
    >
      <section className="relative w-full max-w-[393px] overflow-hidden rounded-[40px] border border-solid border-[#d7d7d7] bg-[#f8f8f8] shadow-[0px_4px_80px_17px_#5858581a]">
        <header className="flex h-9 items-center px-8 pt-5">
          <div className="relative h-[22.5px] w-[29.2px]">
            <span className="[font-family:'Helvetica-Bold',Helvetica] absolute left-0 top-0 whitespace-nowrap text-[15px] font-bold leading-[22.5px] tracking-[0] text-black">
              9:41
            </span>
          </div>
        </header>
        <div className="px-8 pb-20 pt-10">
          <div className="mb-8 flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              className="h-auto w-auto p-0 text-[#201e1e] hover:bg-transparent"
              aria-label="Go back"
            >
              <ChevronLeftIcon className="h-6 w-6 stroke-[2.25]" />
            </Button>
            <nav aria-label="Progress" className="flex items-center gap-2">
              {steps.map((active, index) => (
                <span
                  key={`step-${index}`}
                  className={
                    active
                      ? "h-1 w-6 rounded-full bg-[#ba9156]"
                      : "h-1 w-2 rounded-full bg-[#c9ced6]"
                  }
                />
              ))}
            </nav>
            <div className="w-6" aria-hidden="true" />
          </div>
          <section className="mb-6 flex items-start justify-between gap-4">
            <div className="max-w-[230px]">
              <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[1.02] tracking-[0] text-[#201e1e]">
                Add your first watch
              </h1>
              <p className="[font-family:'Poppins',Helvetica] mt-4 text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
                We&apos;ll personalize protection insights based on your
                collection
              </p>
            </div>
            <Button
              variant="ghost"
              className="[font-family:'Poppins',Helvetica] h-auto px-0 py-0 text-sm font-medium leading-[21px] tracking-[0] text-[#ba9156] hover:bg-transparent hover:text-[#ba9156]"
            >
              Add later
            </Button>
          </section>
          <div className="relative mb-8">
            <Input
              defaultValue=""
              placeholder="Search for a watch..."
              className="[font-family:'Poppins',Helvetica] h-[47px] rounded-[20px] border border-solid border-[#1717170d] bg-white pl-11 pr-4 text-sm font-normal tracking-[0] text-[#212121] shadow-[0px_2px_10px_2px_#00000012] placeholder:text-[#21212180] focus-visible:ring-0"
            />
            <span
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2"
              aria-hidden="true"
            >
              <svg
                className="absolute left-[1.5px] top-[1.5px]"
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
              >
                <path
                  d="M7.49677 14.1605C11.1771 14.1605 14.1605 11.1771 14.1605 7.49677C14.1605 3.81648 11.1771 0.833008 7.49677 0.833008C3.81648 0.833008 0.833008 3.81648 0.833008 7.49677C0.833008 11.1771 3.81648 14.1605 7.49677 14.1605Z"
                  stroke="#023F3C"
                  strokeWidth="1.66594"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M9.16279 15.8266C12.8431 15.8266 15.8266 12.8431 15.8266 9.16279C15.8266 5.48249 12.8431 2.49902 9.16279 2.49902C5.48249 2.49902 2.49902 5.48249 2.49902 9.16279C2.49902 12.8431 5.48249 15.8266 9.16279 15.8266Z"
                  stroke="#023F3C"
                  strokeWidth="1.66594"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17.4924 17.4924L13.9106 13.9106"
                  stroke="#023F3C"
                  strokeWidth="1.66594"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <section
            aria-label="Watch selection"
            className="grid grid-cols-3 gap-x-3 gap-y-8"
          >
            {watches.map((watch, index) => (
              <article key={`${watch.name}-${index}`} className="flex flex-col">
                <Card className="rounded-[5px] border border-solid border-[#1717170d] bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]">
                  <CardContent className="h-[183px] p-0" />
                </Card>
                <div className="pt-2 text-center">
                  <h2 className="[font-family:'Poppins',Helvetica] truncate text-[11px] font-medium leading-[13.8px] tracking-[0] text-[#282931]">
                    {watch.name}
                  </h2>
                  <p className="[font-family:'Heebo',Helvetica] text-[9px] font-light leading-[13.5px] tracking-[0.90px] text-[#717182]">
                    {watch.brand}
                  </p>
                </div>
              </article>
            ))}
          </section>
        </div>
        <div className="absolute bottom-[10px] left-1/2 h-[5px] w-[135px] -translate-x-1/2 rounded-[100px] bg-[#b8bfc8]" />
      </section>
    </main>
  );
};
