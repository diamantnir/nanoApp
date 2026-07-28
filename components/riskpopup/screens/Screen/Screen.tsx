import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const statsCards = [
  {
    icon: "https://c.animaapp.com/mrc1wv8uqmmgfI/img/icon-1.svg",
    label: "INCIDENTS",
    value: "35",
    description: "Last 30 days",
  },
  {
    icon: "https://c.animaapp.com/mrc1wv8uqmmgfI/img/icon-2.svg",
    label: "PEAK HOURS",
    value: "10PM - 2AM",
    description: "Highest watch theft activity",
  },
];

const commonStolenWatches = [
  "Rolex Submariner",
  "Rolex Datejust",
  "Patek Philippe Nautilus",
  "Audemars Piguet Royal Oak",
];

const theftMethods = [
  "Distraction grab",
  "Wrist snatch",
  "E-bike grab",
  "Night venue",
];

export const Screen = (): JSX.Element => {
  return (
    <main
      className="min-h-screen w-full bg-[#fcfbf9] border-t-[0.67px] [border-top-style:solid] border-[#ece9e3]"
      data-model-id="307:3902"
    >
      <section className="mx-auto flex min-h-screen w-full max-w-[394px] flex-col px-6 pb-10 pt-[33px]">
        <header className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="[font-family:'Inter',Helvetica] text-[26px] font-bold leading-[26px] tracking-[-0.28px] text-[#111111]">
              Soho
            </h1>
            <p className="[font-family:'Inter',Helvetica] text-[15px] font-medium leading-[22.5px] tracking-[-0.23px] text-[#7b7b7b]">
              London, UK
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            className="h-[44px] w-[44px] rounded-full border border-[#d9d5cf] bg-[#f4f2ef] p-0 shadow-[0px_2px_6px_#1111110d] hover:bg-[#efebe6]"
            aria-label="Close"
          >
            <img
              className="h-11 w-11"
              alt="Button"
              src="https://c.animaapp.com/mrc1wv8uqmmgfI/img/button.svg"
            />
          </Button>
        </header>
        <Card className="mt-[29px] rounded-[24px] border-[0.67px] border-[#ece9e3] bg-white shadow-[0px_4px_25px_#11111108]">
          <CardContent className="flex items-center gap-[18px] p-[18.7px]">
            <div className="flex h-[59.99px] w-[59.99px] items-center justify-center rounded-full border-[1.35px] border-[#b88a45] bg-[#f6f0e766]">
              <span className="[font-family:'Inter',Helvetica] text-[22px] font-bold leading-[33px] tracking-[-0.81px] text-[#111111]">
                65
              </span>
            </div>
            <div className="flex flex-col gap-[10px]">
              <h2 className="[font-family:'Inter',Helvetica] text-[17px] font-normal leading-[17px] tracking-[-0.43px] text-[#111111]">
                Watch Theft Risk
              </h2>
              <div className="flex items-center gap-[6px]">
                <img
                  className="h-3.5 w-3.5"
                  alt="Icon"
                  src="https://c.animaapp.com/mrc1wv8uqmmgfI/img/icon.svg"
                />
                <span className="[font-family:'Inter',Helvetica] text-[13px] font-normal leading-[13px] tracking-[-0.08px] text-[#b88a45]">
                  Rising
                </span>
                <span className="[font-family:'Inter',Helvetica] text-[13px] font-bold leading-[13px] tracking-[-0.08px] text-[#7b7b7b]">
                  ·
                </span>
                <span className="[font-family:'Inter',Helvetica] text-[13px] font-medium leading-[13px] tracking-[-0.08px] text-[#7b7b7b]">
                  high confidence
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <section className="mt-[22px] grid grid-cols-2 gap-3">
          {statsCards.map((card) => (
            <Card
              key={card.label}
              className="rounded-[20px] border-[0.67px] border-[#ece9e3] bg-white shadow-[0px_4px_25px_#11111108]"
            >
              <CardContent className="flex min-h-[120px] flex-col px-[17px] pb-4 pt-[17px]">
                <div className="flex items-center gap-[6px]">
                  <img className="h-3.5 w-3.5" alt="Icon" src={card.icon} />
                  <span className="[font-family:'Inter',Helvetica] text-[10px] font-bold leading-[10px] tracking-[0.62px] text-[#7b7b7b]">
                    {card.label}
                  </span>
                </div>
                <div className="mt-[18px]">
                  <p
                    className={`[font-family:'Inter',Helvetica] font-bold text-[#111111] ${
                      card.label === "INCIDENTS"
                        ? "text-2xl leading-6 tracking-[0.07px]"
                        : "text-base leading-4 tracking-[-0.31px]"
                    }`}
                  >
                    {card.value}
                  </p>
                </div>
                <p className="mt-[14px] max-w-[133px] [font-family:'Inter',Helvetica] text-xs font-medium leading-[16.5px] tracking-[0] text-[#7b7b7b]">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>
        <section className="mt-[29px]">
          <h3 className="[font-family:'Inter',Helvetica] text-[11px] font-bold leading-[16.5px] tracking-[0.56px] text-[#7b7b7b]">
            COMMON STOLEN WATCHES
          </h3>
          <div className="mt-3 flex flex-wrap gap-x-[10px] gap-y-[10px]">
            {commonStolenWatches.map((item) => (
              <button
                key={item}
                type="button"
                className="flex h-8 items-center rounded-full border-[0.67px] border-[#ece9e3] bg-white px-[16.7px] shadow-[0px_2px_10px_#00000005] transition-colors hover:bg-[#faf7f3]"
              >
                <span className="[font-family:'Inter',Helvetica] text-[13px] font-medium leading-[13px] tracking-[-0.08px] text-[#111111] whitespace-nowrap">
                  {item}
                </span>
              </button>
            ))}
          </div>
        </section>
        <section className="mt-[37px]">
          <h3 className="[font-family:'Inter',Helvetica] text-[11px] font-bold leading-[16.5px] tracking-[0.56px] text-[#7b7b7b]">
            WATCH THEFT METHODS
          </h3>
          <div className="mt-3 flex flex-wrap gap-x-[8px] gap-y-[8px]">
            {theftMethods.map((item) => (
              <button
                key={item}
                type="button"
                className="flex h-8 items-center rounded-full border-[0.67px] border-[#ece9e3] bg-white px-[16.7px] shadow-[0px_2px_10px_#00000005] transition-colors hover:bg-[#faf7f3]"
              >
                <span className="[font-family:'Inter',Helvetica] text-[13px] font-medium leading-[13px] tracking-[-0.08px] text-[#111111] whitespace-nowrap">
                  {item}
                </span>
              </button>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
};
