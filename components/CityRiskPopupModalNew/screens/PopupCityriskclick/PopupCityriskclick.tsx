import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const statCards = [
  {
    title: "INCIDENTS",
    icon: "https://c.animaapp.com/mrgl9v4jpuIdi5/img/icon-1.svg",
    value: "35",
    description: "Last 30 days",
    width: "min-w-0 flex-1 basis-0",
    valueClassName:
      "[font-family:'Montserrat',Helvetica] text-2xl leading-9 font-semibold text-white",
    descriptionClassName:
      "[font-family:'Roboto',Helvetica] text-[11px] leading-[16.5px] font-medium text-[#757575]",
  },
  {
    title: "PEAK HOURS",
    icon: "https://c.animaapp.com/mrgl9v4jpuIdi5/img/icon-2.svg",
    value: "10PM - 2AM",
    description: "Highest watch theft activity",
    width: "min-w-0 flex-[1.1935]",
    valueClassName:
      "[font-family:'Roboto',Helvetica] text-[15px] leading-[22.5px] font-semibold text-white",
    descriptionClassName:
      "[font-family:'Roboto',Helvetica] text-[11px] leading-[16.5px] font-medium text-[#757575]",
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

export const PopupCityriskclick = (): JSX.Element => {
  return (
    <main
      className="relative flex min-h-[725px] w-full max-w-[336px] flex-col overflow-hidden rounded-[30px] border border-solid border-[#ffffff10] bg-[linear-gradient(180deg,rgba(30,30,30,1)_0%,rgba(26,26,26,1)_20%,rgba(26,26,26,1)_40%,rgba(29,29,29,1)_60%,rgba(24,24,24,1)_80%,rgba(34,34,34,1)_100%)] px-6 pb-8 pt-4 text-left"
      data-model-id="50:179"
    >
      <header className="flex h-12 items-start">
        <div className="pt-0.5 [font-family:'Roboto',Helvetica] text-xs font-medium leading-4 text-[#f5efea]">
          9:41
        </div>
      </header>
      <section className="flex items-start justify-between pb-0 pt-2.5">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="[font-family:'Oswald',Helvetica] text-[22px] font-medium leading-6 tracking-[0] text-[#f5efea]">
            Chelsea
          </h1>
          <p className="[font-family:'Roboto',Helvetica] text-[13px] font-normal leading-4 tracking-[0] text-[#ffffff99]">
            London, UK
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-14 w-14 shrink-0 rounded-full border border-white bg-transparent p-0 text-white hover:bg-white/5"
          aria-label="Close"
        >
          <img
            className="h-14 w-14"
            alt="Button"
            src="https://c.animaapp.com/mrgl9v4jpuIdi5/img/button.svg"
          />
        </Button>
      </section>
      <section className="mt-5">
        <Card className="overflow-hidden rounded-3xl border-[0.67px] border-solid border-[#ffffff1a] bg-[linear-gradient(135deg,rgba(34,34,34,0.8)_0%,rgba(39,39,39,0.8)_14%,rgba(39,39,39,0.8)_29%,rgba(45,45,45,0.8)_57%,rgba(40,40,40,0.8)_71%,rgba(40,40,40,0.8)_86%,rgba(29,29,29,0.8)_100%)] shadow-[0px_25px_50px_-12px_#00000040] backdrop-blur-sm">
          <CardContent className="flex items-center gap-5 px-[15px] py-[21px]">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-solid border-[#c6a477] bg-[#c6a4771a]">
              <span className="[font-family:'Roboto',Helvetica] text-2xl font-semibold leading-9 tracking-[0] text-white">
                65
              </span>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <h2 className="[font-family:'Oswald',Helvetica] text-lg font-medium leading-6 tracking-[0] text-[#f5efea]">
                Watch Theft Risk
              </h2>
              <div className="flex flex-wrap items-center gap-[5px]">
                <img
                  className="h-3.5 w-3.5 shrink-0"
                  alt="Icon"
                  src="https://c.animaapp.com/mrgl9v4jpuIdi5/img/icon.svg"
                />
                <span className="[font-family:'Roboto',Helvetica] text-xs font-medium leading-[18px] tracking-[0] text-[#c6a477]">
                  Rising
                </span>
                <span className="[font-family:'Montserrat',Helvetica] text-xs font-medium leading-[18px] tracking-[0] text-[#929292]">
                  ·
                </span>
                <span className="[font-family:'Roboto',Helvetica] text-xs font-medium leading-[18px] tracking-[0] text-[#929292]">
                  high confidence
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      <section className="mt-[19px] grid grid-cols-2 gap-3.5">
        {statCards.map((card) => (
          <Card
            key={card.title}
            className={`overflow-hidden rounded-2xl border border-solid border-[#2a2a2a] bg-[linear-gradient(180deg,rgba(33,33,33,1)_0%,rgba(35,35,35,1)_20%,rgba(38,38,38,1)_40%,rgba(33,33,33,1)_60%,rgba(41,41,41,1)_80%,rgba(37,37,37,1)_100%)] shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]`}
          >
            <CardContent className="flex h-full flex-col px-[17px] py-[17px]">
              <div className="flex items-center gap-1.5">
                <img
                  className="h-3.5 w-3.5 shrink-0"
                  alt="Icon"
                  src={card.icon}
                />
                <span className="[font-family:'Roboto',Helvetica] text-[10px] font-semibold leading-[15px] tracking-[0.50px] text-[#929292]">
                  {card.title}
                </span>
              </div>
              <div className="mt-3">
                <div className={card.valueClassName}>{card.value}</div>
              </div>
              <div className="mt-1">
                <p className={card.descriptionClassName}>{card.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
      <section className="mt-[31px]">
        <h3 className="[font-family:'Roboto',Helvetica] text-[11px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
          COMMON STOLEN WATCHES
        </h3>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {stolenWatches.map((watch) => (
            <Badge
              key={watch}
              variant="outline"
              className="h-9 rounded-full border border-solid border-[#363636] bg-[#272727] px-[15px] py-0 [font-family:'Roboto',Helvetica] text-[13px] font-medium leading-[18px] tracking-[0] text-[#c5c5c5] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
            >
              {watch}
            </Badge>
          ))}
        </div>
      </section>
      <section className="mt-[31px]">
        <h3 className="[font-family:'Roboto',Helvetica] text-[11px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
          WATCH THEFT METHODS
        </h3>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {theftMethods.map((method) => (
            <Badge
              key={method}
              variant="outline"
              className="h-9 rounded-full border border-solid border-[#363636] bg-[#272727] px-[15px] py-0 [font-family:'Roboto',Helvetica] text-[13px] font-medium leading-[18px] tracking-[0] text-[#c5c5c5] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
            >
              {method}
            </Badge>
          ))}
        </div>
      </section>
    </main>
  );
};
