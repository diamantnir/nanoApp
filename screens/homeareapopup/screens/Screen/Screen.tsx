import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const statCards = [
  {
    id: "incidents",
    icon: "https://c.animaapp.com/mqs53td7owmJfc/img/icon-1.svg",
    label: "INCIDENTS",
    value: "35",
    description: "Last 30 days",
  },
  {
    id: "peak-hours",
    icon: "https://c.animaapp.com/mqs53td7owmJfc/img/icon-2.svg",
    label: "PEAK HOURS",
    value: "10PM - 2AM",
    description: "Highest watch theft activity",
  },
];

const stolenWatches = [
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
      <section className="mx-auto flex min-h-screen w-full max-w-[394px] flex-col px-6 pb-10 pt-10">
        <header className="mb-7 flex items-start justify-between">
          <div className="flex flex-col">
            <h1 className="[font-family:'Inter',Helvetica] text-[30px] font-bold leading-[1.05] tracking-[-0.5px] text-[#111111]">
              Soho
            </h1>
            <p className="[font-family:'Inter',Helvetica] text-[15px] font-medium leading-[22.5px] tracking-[-0.23px] text-[#7b7b7b]">
              London, UK
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            className="h-auto rounded-full border border-[#d8d4cd] bg-[#f5f3ef] p-0 shadow-[0px_2px_8px_#11111110] hover:bg-[#efebe5]"
            aria-label="Close"
          >
            <img
              className="h-11 w-11"
              alt="Button"
              src="https://c.animaapp.com/mqs53td7owmJfc/img/button.svg"
            />
          </Button>
        </header>
        <Card className="mb-6 rounded-[24px] border-[0.67px] border-[#ece9e3] bg-white shadow-[0px_4px_25px_#11111108]">
          <CardContent className="flex items-center gap-[18px] p-[18px]">
            <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-[1.35px] border-[#b88a45] bg-[#f6f0e766]">
              <span className="[font-family:'Inter',Helvetica] text-[22px] font-bold leading-[33px] tracking-[-0.81px] text-[#111111]">
                65
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="[font-family:'Inter',Helvetica] text-[17px] font-normal leading-[17px] tracking-[-0.43px] text-[#111111]">
                Watch Theft Risk
              </h2>
              <div className="flex items-center gap-1.5">
                <img
                  className="h-3.5 w-3.5"
                  alt="Icon"
                  src="https://c.animaapp.com/mqs53td7owmJfc/img/icon.svg"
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
        <section className="mb-7 grid grid-cols-2 gap-[14px]">
          {statCards.map((card) => (
            <Card
              key={card.id}
              className="rounded-[20px] border-[0.67px] border-[#ece9e3] bg-white shadow-[0px_4px_25px_#11111108]"
            >
              <CardContent className="flex min-h-[120px] flex-col p-[17px]">
                <div className="mb-4 flex items-center gap-[6px]">
                  <img className="h-3.5 w-3.5" alt="Icon" src={card.icon} />
                  <span className="[font-family:'Inter',Helvetica] text-[10px] font-bold leading-[10px] tracking-[0.62px] text-[#7b7b7b]">
                    {card.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col">
                  <div
                    className={`[font-family:'Inter',Helvetica] text-[#111111] ${
                      card.id === "incidents"
                        ? "text-2xl font-bold leading-6 tracking-[0.07px]"
                        : "text-[16px] font-bold leading-4 tracking-[-0.31px]"
                    }`}
                  >
                    {card.value}
                  </div>
                  <p className="mt-3 [font-family:'Inter',Helvetica] text-xs font-medium leading-[16.5px] tracking-[0] text-[#7b7b7b]">
                    {card.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
        <section className="mb-8">
          <h3 className="mb-3 [font-family:'Inter',Helvetica] text-[11px] font-bold leading-[16.5px] tracking-[0.56px] text-[#7b7b7b]">
            COMMON STOLEN WATCHES
          </h3>
          <div className="flex flex-wrap gap-x-2.5 gap-y-[10px]">
            {stolenWatches.map((watch) => (
              <button
                key={watch}
                type="button"
                className="inline-flex h-8 items-center rounded-full border-[0.67px] border-[#ece9e3] bg-white px-4 shadow-[0px_2px_10px_#00000005] transition-colors hover:bg-[#faf8f5]"
              >
                <span className="[font-family:'Inter',Helvetica] text-[13px] font-medium leading-[13px] tracking-[-0.08px] text-[#111111] whitespace-nowrap">
                  {watch}
                </span>
              </button>
            ))}
          </div>
        </section>
        <section>
          <h3 className="mb-3 [font-family:'Inter',Helvetica] text-[11px] font-bold leading-[16.5px] tracking-[0.56px] text-[#7b7b7b]">
            WATCH THEFT METHODS
          </h3>
          <div className="flex flex-wrap gap-x-2.5 gap-y-[10px]">
            {theftMethods.map((method) => (
              <button
                key={method}
                type="button"
                className="inline-flex h-8 items-center rounded-full border-[0.67px] border-[#ece9e3] bg-white px-4 shadow-[0px_2px_10px_#00000005] transition-colors hover:bg-[#faf8f5]"
              >
                <span className="[font-family:'Inter',Helvetica] text-[13px] font-medium leading-[13px] tracking-[-0.08px] text-[#111111] whitespace-nowrap">
                  {method}
                </span>
              </button>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
};
