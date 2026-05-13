import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const statCards = [
  {
    title: "INCIDENTS",
    icon: "https://c.animaapp.com/mp34l8u2tD7VTu/img/icon-1.svg",
    value: "35",
    description: "Last 30 days",
    widthClass: "min-w-0 flex-1",
    valueClass:
      "[font-family:'Montserrat',Helvetica] font-semibold text-white text-2xl leading-9 tracking-[0]",
    descriptionClass:
      "[font-family:'Roboto',Helvetica] font-medium text-[#65857c] text-[11px] leading-[16.5px] tracking-[0]",
  },
  {
    title: "PEAK HOURS",
    icon: "https://c.animaapp.com/mp34l8u2tD7VTu/img/icon-2.svg",
    value: "10PM - 2AM",
    description: "Highest watch theft activity",
    widthClass: "min-w-0 flex-[1.2]",
    valueClass:
      "[font-family:'Roboto',Helvetica] font-semibold text-white text-[15px] leading-[22.5px] tracking-[0]",
    descriptionClass:
      "[font-family:'Roboto',Helvetica] font-medium text-[#65857c] text-[11px] leading-[16.5px] tracking-[0]",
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

export const PopupCityriskscreen = (): JSX.Element => {
  return (
    <main
      className="relative flex min-h-[725px] w-full max-w-[336px] flex-col overflow-hidden rounded-[30px] border border-solid border-[#ffffff10] bg-[linear-gradient(180deg,rgba(17,26,24,1)_0%,rgba(16,24,22,1)_20%,rgba(14,22,20,1)_40%,rgba(13,20,18,1)_60%,rgba(11,18,16,1)_80%,rgba(10,16,14,1)_100%)] text-[#f5efea] shadow-[0px_18px_40px_0px_rgba(0,0,0,0.28)]"
      data-model-id="50:179"
    >
      <header className="flex min-h-12 items-end px-6 pb-1 pt-4">
        <p className="h-4 w-6 [font-family:'Roboto',Helvetica] text-xs font-medium leading-4 tracking-[0] text-[#f5efea]">
          9:41
        </p>
      </header>
      <section className="flex items-start justify-between px-6 pb-0 pt-2.5">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="[font-family:'Oswald',Helvetica] text-[22px] font-medium leading-6 tracking-[0] text-[#f5efea]">
            Shoreditch
          </h1>
          <p className="[font-family:'Roboto',Helvetica] text-[13px] font-normal leading-4 tracking-[0] text-[#ffffff99]">
            London, UK
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          className="h-auto w-auto shrink-0 rounded-full p-0 hover:bg-transparent"
          aria-label="Close"
        >
          <img
            className="h-14 w-14"
            alt="Button"
            src="https://c.animaapp.com/mp34l8u2tD7VTu/img/button.svg"
          />
        </Button>
      </section>
      <section className="flex flex-1 flex-col gap-6 px-6 pb-8 pt-[22px]">
        <Card className="relative overflow-hidden rounded-2xl border border-solid border-[#1d3b31] bg-[linear-gradient(135deg,rgba(17,35,30,1)_0%,rgba(16,33,28,1)_14%,rgba(15,31,26,1)_29%,rgba(14,29,25,1)_43%,rgba(13,27,23,1)_57%,rgba(12,26,21,1)_71%,rgba(11,24,20,1)_86%,rgba(10,22,18,1)_100%)] shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a]">
          <CardContent className="relative flex items-center gap-5 px-[15px] py-[21px]">
            <div className="absolute left-[-15px] top-[-15px] h-24 w-24 rounded-[33554400px] bg-[#c6a477] opacity-20 blur-[60px]" />
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-solid border-[#c6a477] bg-[#c6a4771a] shadow-[0px_0px_20px_#c6a4774c]">
              <span className="[font-family:'Roboto',Helvetica] text-2xl font-semibold leading-9 tracking-[0] text-white">
                65
              </span>
            </div>
            <div className="relative flex min-w-0 flex-col gap-1.5">
              <h2 className="[font-family:'Oswald',Helvetica] text-lg font-medium leading-6 tracking-[0] text-[#f5efea]">
                Watch Theft Risk
              </h2>
              <div className="flex items-center gap-[5px]">
                <img
                  className="h-3.5 w-3.5 shrink-0"
                  alt="Icon"
                  src="https://c.animaapp.com/mp34l8u2tD7VTu/img/icon.svg"
                />
                <span className="[font-family:'Roboto',Helvetica] text-xs font-medium leading-[18px] tracking-[0] text-[#c6a477]">
                  Rising
                </span>
                <span className="[font-family:'Montserrat',Helvetica] text-xs font-medium leading-[18px] tracking-[0] text-[#8ea69f]">
                  ·
                </span>
                <span className="[font-family:'Roboto',Helvetica] text-xs font-medium leading-[18px] tracking-[0] text-[#8ea69f]">
                  high confidence
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <section className="grid grid-cols-2 gap-3.5">
          {statCards.map((card) => (
            <Card
              key={card.title}
              className={`rounded-2xl border border-solid border-[#1d3b31] bg-[linear-gradient(180deg,rgba(17,35,30,1)_0%,rgba(16,33,28,1)_20%,rgba(15,31,27,1)_40%,rgba(14,30,25,1)_60%,rgba(13,28,24,1)_80%,rgba(12,26,22,1)_100%)] shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a] ${card.widthClass}`}
            >
              <CardContent className="flex h-full flex-col px-[17px] py-[17px]">
                <div className="flex items-center gap-1.5">
                  <img
                    className="h-3.5 w-3.5 shrink-0"
                    alt="Icon"
                    src={card.icon}
                  />
                  <span className="[font-family:'Roboto',Helvetica] text-[10px] font-semibold leading-[15px] tracking-[0.50px] text-[#8ea69f]">
                    {card.title}
                  </span>
                </div>
                <div className="mt-3">
                  <p className={card.valueClass}>{card.value}</p>
                </div>
                <div className="mt-1">
                  <p className={card.descriptionClass}>{card.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
        <section className="flex flex-col gap-3">
          <h3 className="[font-family:'Roboto',Helvetica] text-[11px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#8ea69f]">
            COMMON STOLEN WATCHES
          </h3>
          <div className="flex flex-wrap gap-2">
            {stolenWatches.map((watch) => (
              <Button
                key={watch}
                type="button"
                variant="secondary"
                className="h-auto rounded-full border border-solid border-[#224238] bg-[#162d26] px-[15px] py-[9px] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] hover:bg-[#1a342c] [font-family:'Roboto',Helvetica] text-[13px] font-medium leading-[18px] tracking-[0] text-[#a6c0b8]"
              >
                {watch}
              </Button>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-3 pt-1">
          <h3 className="[font-family:'Roboto',Helvetica] text-[11px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#8ea69f]">
            WATCH THEFT METHODS
          </h3>
          <div className="flex flex-wrap gap-2">
            {theftMethods.map((method) => (
              <Button
                key={method}
                type="button"
                variant="secondary"
                className="h-auto rounded-full border border-solid border-[#224238] bg-[#162d26] px-[15px] py-[9px] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] hover:bg-[#1a342c] [font-family:'Roboto',Helvetica] text-[13px] font-medium leading-[18px] tracking-[0] text-[#a6c0b8]"
              >
                {method}
              </Button>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
};
