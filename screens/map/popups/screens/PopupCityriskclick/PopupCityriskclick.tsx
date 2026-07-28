import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const statsCards = [
  {
    title: "INCIDENTS",
    icon: "https://c.animaapp.com/mq7ynfdpU1N319/img/icon-8.svg",
    value: "35",
    description: "Last 30 days",
    className: "min-h-[118px]",
    valueClassName:
      "[font-family:'Montserrat',Helvetica] font-semibold text-white text-2xl leading-9",
    descriptionClassName:
      "[font-family:'Roboto',Helvetica] font-medium text-[#757575] text-[11px] leading-[16.5px]",
  },
  {
    title: "PEAK HOURS",
    icon: "https://c.animaapp.com/mq7ynfdpU1N319/img/icon-6.svg",
    value: "10PM - 2AM",
    description: "Highest watch theft activity",
    className: "min-h-[118px]",
    valueClassName:
      "[font-family:'Roboto',Helvetica] font-semibold text-white text-[15px] leading-[22.5px]",
    descriptionClassName:
      "[font-family:'Roboto',Helvetica] font-medium text-[#757575] text-[11px] leading-[16.5px]",
  },
];

const watchGroups = [
  ["Rolex Submariner", "Rolex Datejust"],
  ["Patek Philippe Nautilus"],
  ["Audemars Piguet Royal Oak"],
];

const methodGroups = [
  ["Distraction grab", "Wrist snatch"],
  ["E-bike grab", "Night venue"],
];

export const PopupCityriskclick = (): JSX.Element => {
  return (
    <main
      className="w-full min-h-screen bg-[#e5e5e5] p-4 flex items-start justify-center"
      data-model-id="50:179"
    >
      <section className="w-full max-w-[338px] overflow-hidden rounded-[30px] border border-solid border-[#ffffff10] bg-[linear-gradient(180deg,rgba(30,30,30,1)_0%,rgba(26,26,26,1)_20%,rgba(26,26,26,1)_40%,rgba(29,29,29,1)_60%,rgba(24,24,24,1)_80%,rgba(34,34,34,1)_100%)] shadow-[0_20px_40px_rgba(0,0,0,0.18)]">
        <header className="px-6 pt-4">
          <div className="flex h-8 items-center">
            <p className="w-6 h-4 [font-family:'Roboto',Helvetica] font-medium text-[#f5efea] text-xs tracking-[0] leading-4 whitespace-nowrap">
              9:41
            </p>
          </div>
          <div className="mt-4 flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <h1 className="[font-family:'Oswald',Helvetica] font-medium text-[#f5efea] text-[22px] tracking-[0] leading-6 whitespace-nowrap">
                Chelsea
              </h1>
              <p className="[font-family:'Roboto',Helvetica] font-normal text-[#ffffff99] text-[13px] tracking-[0] leading-4">
                London, UK
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              className="h-14 w-14 rounded-full p-0 hover:bg-transparent"
            >
              <img
                className="h-14 w-14"
                alt="Button"
                src="https://c.animaapp.com/mq7ynfdpU1N319/img/button-1.svg"
              />
            </Button>
          </div>
        </header>
        <div className="px-6 pt-5 pb-8">
          <Card className="rounded-3xl border-[0.67px] border-solid border-[#ffffff1a] bg-[linear-gradient(135deg,rgba(34,34,34,0.8)_0%,rgba(39,39,39,0.8)_14%,rgba(39,39,39,0.8)_29%,rgba(45,45,45,0.8)_57%,rgba(40,40,40,0.8)_71%,rgba(40,40,40,0.8)_86%,rgba(29,29,29,0.8)_100%)] shadow-[0px_25px_50px_-12px_#00000040] backdrop-blur-sm">
            <CardContent className="flex items-center gap-5 p-[15px] pr-[18px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-solid border-[#c6a477] bg-[#c6a4771a]">
                <span className="[font-family:'Roboto',Helvetica] font-semibold text-white text-2xl tracking-[0] leading-9 whitespace-nowrap">
                  65
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-1.5">
                <h2 className="[font-family:'Oswald',Helvetica] font-medium text-[#f5efea] text-lg tracking-[0] leading-6 whitespace-nowrap">
                  Watch Theft Risk
                </h2>
                <div className="flex items-center gap-[5px]">
                  <img
                    className="h-3.5 w-3.5"
                    alt="Icon"
                    src="https://c.animaapp.com/mq7ynfdpU1N319/img/icon.svg"
                  />
                  <span className="[font-family:'Roboto',Helvetica] font-medium text-[#c6a477] text-xs tracking-[0] leading-[18px] whitespace-nowrap">
                    Rising
                  </span>
                  <span className="[font-family:'Montserrat',Helvetica] font-medium text-[#929292] text-xs tracking-[0] leading-[18px] whitespace-nowrap">
                    ·
                  </span>
                  <span className="[font-family:'Roboto',Helvetica] font-medium text-[#929292] text-xs tracking-[0] leading-[18px] whitespace-nowrap">
                    high confidence
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
          <section className="mt-[18px] grid grid-cols-2 gap-3.5">
            {statsCards.map((card) => (
              <Card
                key={card.title}
                className={`rounded-2xl border border-solid border-[#2a2a2a] bg-[linear-gradient(180deg,rgba(33,33,33,1)_0%,rgba(35,35,35,1)_20%,rgba(38,38,38,1)_40%,rgba(33,33,33,1)_60%,rgba(41,41,41,1)_80%,rgba(37,37,37,1)_100%)] shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a] ${card.className}`}
              >
                <CardContent className="flex h-full flex-col p-[17px]">
                  <div className="flex items-center gap-1.5">
                    <img className="h-3.5 w-3.5" alt="Icon" src={card.icon} />
                    <span className="[font-family:'Roboto',Helvetica] font-semibold text-[#929292] text-[10px] tracking-[0.50px] leading-[15px] whitespace-nowrap">
                      {card.title}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className={card.valueClassName}>{card.value}</p>
                  </div>
                  <div className="mt-1">
                    <p className={card.descriptionClassName}>
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
          <section className="mt-8">
            <h3 className="[font-family:'Roboto',Helvetica] font-semibold text-[#929292] text-[11px] tracking-[0.55px] leading-[16.5px] whitespace-nowrap">
              COMMON STOLEN WATCHES
            </h3>
            <div className="mt-3 flex flex-col gap-3">
              {watchGroups.map((group, index) => (
                <div
                  key={`watch-group-${index}`}
                  className="flex flex-wrap gap-2"
                >
                  {group.map((watch) => (
                    <div
                      key={watch}
                      className="flex h-9 items-center rounded-[33554400px] border border-solid border-[#363636] bg-[#272727] px-[15px] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
                    >
                      <span className="[font-family:'Roboto',Helvetica] font-medium text-[#c5c5c5] text-[13px] tracking-[0] leading-[18px] whitespace-nowrap">
                        {watch}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
          <section className="mt-8">
            <h3 className="[font-family:'Roboto',Helvetica] font-semibold text-[#929292] text-[11px] tracking-[0.55px] leading-[16.5px] whitespace-nowrap">
              WATCH THEFT METHODS
            </h3>
            <div className="mt-3 flex flex-col gap-3">
              {methodGroups.map((group, index) => (
                <div
                  key={`method-group-${index}`}
                  className="flex flex-wrap gap-2"
                >
                  {group.map((method) => (
                    <div
                      key={method}
                      className="flex h-9 items-center rounded-[33554400px] border border-solid border-[#363636] bg-[#272727] px-[15px] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
                    >
                      <span className="[font-family:'Roboto',Helvetica] font-medium text-[#c5c5c5] text-[13px] tracking-[0] leading-[18px] whitespace-nowrap">
                        {method}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
};
