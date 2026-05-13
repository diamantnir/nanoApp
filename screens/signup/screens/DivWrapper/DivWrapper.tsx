import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const purchaseOptions = [
  {
    id: "official-website",
    title: "NANO CLEAR",
    subtitle: "NANO CLEAR OFFICIAL WEBSITE",
    type: "featured" as const,
  },
  {
    id: "amazon",
    label: "Amazon",
    icon: "https://c.animaapp.com/mox8bpoeSjpMfG/img/icon-2.svg",
    iconAlt: "Amazon icon",
    type: "option" as const,
  },
  {
    id: "physical-location",
    label: "Physical Location",
    icon: "https://c.animaapp.com/mox8bpoeSjpMfG/img/icon.svg",
    iconAlt: "Physical location icon",
    type: "option" as const,
  },
  {
    id: "gift",
    label: "Gift",
    icon: "https://c.animaapp.com/mox8bpoeSjpMfG/img/icon-1.svg",
    iconAlt: "Gift icon",
    type: "option" as const,
  },
];

const progressSteps = [
  { id: 1, active: true },
  { id: 2, active: true },
  { id: 3, active: true },
  { id: 4, active: false },
  { id: 5, active: false },
];

export const DivWrapper = (): JSX.Element => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  return (
    <main
      className="flex min-h-screen items-start justify-center bg-white p-2"
      data-model-id="133:349"
    >
      <section className="w-full max-w-[393px] rounded-[38px] border border-[#cfcfd3] bg-[#f8f8f8] shadow-[0px_4px_80px_17px_#5858581a] overflow-hidden">
        <header className="flex h-11 items-center px-8 pt-5 text-black">
          <div className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px]">
            9:41
          </div>
        </header>
        <div className="flex min-h-[838px] flex-col px-8 pb-10 pt-10">
          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              className="h-auto p-0 text-black hover:bg-transparent"
              aria-label="Go back"
            >
              <img
                src="https://c.animaapp.com/mox8bpoeSjpMfG/img/container.svg"
                alt="Back"
                className="h-10 w-10"
              />
            </Button>
            <nav aria-label="Progress" className="flex items-center gap-2">
              {progressSteps.map((step) => (
                <span
                  key={step.id}
                  className={`block h-1 rounded-full ${
                    step.active ? "w-6 bg-[#b3874a]" : "w-[7px] bg-[#c9ced6]"
                  }`}
                />
              ))}
            </nav>
            <div className="w-10" aria-hidden="true" />
          </div>
          <section className="mt-10">
            <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
              Where did you purchase
              <br />
              your Nano Clear Kit?
            </h1>
            <div className="mt-7 space-y-5">
              <Card className="rounded-[14px] border border-[#1717171a] bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]">
                <CardContent className="flex min-h-[86px] flex-col items-center justify-center gap-2.5 px-4 pb-5 pt-[22px]">
                  <div className="[font-family:'Poppins',Helvetica] text-[26px] font-light leading-none tracking-[0.12em] text-black">
                    {purchaseOptions[0].title}
                  </div>
                  <p className="[font-family:'Poppins',Helvetica] text-center text-xs font-light leading-[18px] tracking-[0.60px] text-black">
                    {purchaseOptions[0].subtitle}
                  </p>
                </CardContent>
              </Card>
              <div className="grid grid-cols-3 gap-3">
                {purchaseOptions.slice(1).map((option) => {
                  const isSelected = selectedOption === option.id;

                  return (
                    <Button
                      key={option.id}
                      type="button"
                      variant="ghost"
                      onClick={() => setSelectedOption(option.id)}
                      className={`h-auto rounded-[10px] border px-2 py-[14px] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] hover:bg-white ${
                        isSelected
                          ? "border-[#b3874a] bg-[#fdf8f1]"
                          : "border-[#1717171a] bg-white"
                      }`}
                    >
                      <Card className="w-full border-0 bg-transparent shadow-none">
                        <CardContent className="flex min-h-[61px] flex-col items-center justify-center gap-2 p-0">
                          <img
                            className="h-6 w-6"
                            alt={option.iconAlt}
                            src={option.icon}
                          />
                          <span
                            className={`[font-family:'Poppins',Helvetica] text-center text-[11px] font-medium tracking-[0] text-black ${
                              option.id === "physical-location"
                                ? "leading-[13.8px]"
                                : "leading-[16.5px]"
                            }`}
                          >
                            {option.id === "physical-location" ? (
                              <>
                                Physical
                                <br />
                                Location
                              </>
                            ) : (
                              option.label
                            )}
                          </span>
                        </CardContent>
                      </Card>
                    </Button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
        <footer className="flex justify-center pb-2">
          <div className="h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]" />
        </footer>
      </section>
    </main>
  );
};
