import { ChevronLeftIcon, SearchIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const watchCards = [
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

const progressSteps = [0, 1, 2, 3];

export const DivWrapper = (): JSX.Element => {
  const [selectedWatch, setSelectedWatch] = useState<number | null>(null);

  return (
    <main
      className="flex min-h-screen items-center justify-center bg-[#ececec] p-4"
      data-model-id="133:110"
    >
      <section className="w-full max-w-[393px] rounded-[34px] border border-[#d0d0d0] bg-white p-2 shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
        <div className="flex min-h-[844px] flex-col rounded-[30px] bg-[#f6f6f6] px-6 pb-10 pt-4">
          <header className="flex h-8 items-center">
            <p className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
              9:41
            </p>
          </header>
          <div className="mt-8 flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full p-0 text-[#222222] hover:bg-transparent"
              aria-label="Go back"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </Button>
            <nav className="flex items-center gap-2" aria-label="Progress">
              {progressSteps.map((step, index) => {
                const isActive = index === 0;

                return (
                  <button
                    key={step}
                    type="button"
                    aria-label={`Step ${index + 1}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`h-1.5 rounded-full transition-colors ${
                      isActive ? "w-7 bg-[#ba9156]" : "w-[7px] bg-[#c9ccd2]"
                    }`}
                  />
                );
              })}
            </nav>
            <Button
              type="button"
              variant="ghost"
              className="h-auto p-0 [font-family:'Poppins',Helvetica] text-sm font-medium text-[#ba9156] hover:bg-transparent hover:text-[#ba9156]"
            >
              Skip
            </Button>
          </div>
          <section className="mt-7">
            <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[1.02] text-[#201e1e]">
              Add your first watch
            </h1>
            <p className="mt-3 max-w-[286px] [font-family:'Roboto',Helvetica] text-base font-normal leading-5 text-[#717182]">
              We&apos;ll personalize protection insights based on your
              collection
            </p>
          </section>
          <section className="mt-6">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#8b8b8b]" />
              <Input
                defaultValue=""
                placeholder="SearchIcon for a watch..."
                className="h-[45px] rounded-[20px] border border-[#e8e5e5] bg-[#fbfbfb] pl-11 pr-4 [font-family:'Poppins',Helvetica] text-sm font-normal text-[#212121] placeholder:text-[#21212180] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
          </section>
          <section className="mt-8 flex-1">
            <div className="grid grid-cols-3 gap-x-3 gap-y-8">
              {watchCards.map((watch, index) => {
                const isSelected = selectedWatch === index;

                return (
                  <button
                    key={`${watch.name}-${index}`}
                    type="button"
                    onClick={() => setSelectedWatch(index)}
                    className="flex flex-col items-center text-center"
                  >
                    <Card
                      className={`w-full rounded-[5px] border border-[#1717170d] bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] transition-colors ${
                        isSelected ? "ring-2 ring-[#ba9156]" : ""
                      }`}
                    >
                      <CardContent className="h-[183px] p-0" />
                    </Card>
                    <div className="mt-2 w-full overflow-hidden">
                      <h2 className="[font-family:'Poppins',Helvetica] text-[11px] font-medium leading-[13.8px] text-[#282931] whitespace-nowrap text-center">
                        {watch.name}
                      </h2>
                      <p className="mt-0.5 [font-family:'Heebo',Helvetica] text-[9px] font-light leading-[13.5px] tracking-[0.90px] text-[#717182]">
                        {watch.brand}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
          <footer className="mt-5">
            <Button
              type="button"
              disabled
              className="h-auto min-h-[52px] w-full rounded-[50px] bg-[#ece9e9] px-6 py-3.5 [font-family:'Roboto',Helvetica] text-base font-semibold leading-6 text-black opacity-50 hover:bg-[#ece9e9]"
            >
              Continue
            </Button>
          </footer>
        </div>
      </section>
    </main>
  );
};
