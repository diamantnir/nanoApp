import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const purchaseOptions = [
  {
    id: "official-website",
    label: "Nano Clear Official Website",
    imageSrc: "https://c.animaapp.com/mq7nqaxy6Lnpkt/img/logo-v2-1.png",
    imageAlt: "Logo",
    type: "featured" as const,
  },
  {
    id: "amazon",
    label: "Amazon",
    imageSrc: "https://c.animaapp.com/mq7nqaxy6Lnpkt/img/icon.svg",
    imageAlt: "Amazon icon",
    type: "option" as const,
  },
  {
    id: "store",
    label: "Store",
    imageSrc: "https://c.animaapp.com/mq7nqaxy6Lnpkt/img/icon-3.svg",
    imageAlt: "Store icon",
    type: "option" as const,
  },
  {
    id: "gift",
    label: "Gift",
    imageSrc: "https://c.animaapp.com/mq7nqaxy6Lnpkt/img/icon-1.svg",
    imageAlt: "Gift icon",
    type: "option" as const,
  },
];

const stepIndicators = [
  { id: 1, active: true },
  { id: 2, active: true },
  { id: 3, active: false },
  { id: 4, active: false },
];

export const ElementWrapper = (): JSX.Element => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const featuredOption = purchaseOptions.find(
    (option) => option.type === "featured",
  );
  const quickOptions = purchaseOptions.filter(
    (option) => option.type === "option",
  );

  return (
    <main
      className="flex min-h-screen items-center justify-center bg-[#efefef] p-4"
      data-model-id="133:349"
    >
      <section className="w-full max-w-[393px] rounded-[38px] border border-[#cfcfcf] bg-[#f5f5f5] p-[8px] shadow-[0px_25px_60px_rgba(0,0,0,0.12)]">
        <div className="flex min-h-[852px] flex-col rounded-[32px] bg-[#f8f8f8] px-[22px] pb-10 pt-4">
          <header className="flex h-10 items-center justify-between">
            <div className="min-w-[40px] [font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
              9:41
            </div>
            <div className="flex items-center gap-[8px]">
              {stepIndicators.map((step) => (
                <span
                  key={step.id}
                  className={`block h-[4px] rounded-full ${
                    step.active
                      ? "w-[24px] bg-[#b88747]"
                      : "w-[8px] bg-[#c7c7c7]"
                  }`}
                />
              ))}
            </div>
            <div className="w-[40px]" />
          </header>
          <div className="mt-10 flex items-center">
            <button
              type="button"
              aria-label="Go back"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-black transition-colors hover:bg-black/5"
            >
              <img
                className="h-5 w-5"
                alt="Back"
                src="https://c.animaapp.com/mq7nqaxy6Lnpkt/img/container.svg"
              />
            </button>
          </div>
          <section className="mt-8 flex flex-1 flex-col">
            <h1 className="[font-family:'Oswald',Helvetica] text-[34px] font-normal leading-[1] tracking-[0] text-[#201e1e]">
              Where did you purchase
              <br />
              your Nano Clear?
            </h1>
            {featuredOption && (
              <Card className="mt-8 rounded-[14px] border border-[#1717171a] bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]">
                <CardContent className="flex min-h-[86px] flex-col items-center justify-center gap-[10px] px-4 pb-5 pt-[22px]">
                  <img
                    className="h-[20.41px] w-[167px] object-cover"
                    alt={featuredOption.imageAlt}
                    src={featuredOption.imageSrc}
                  />
                  <p className="[font-family:'Roboto',Helvetica] text-center text-xs font-normal leading-[16.5px] text-black">
                    {featuredOption.label}
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="mt-5 grid grid-cols-3 gap-3">
              {quickOptions.map((option) => {
                const isSelected = selectedOption === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedOption(option.id)}
                    className="text-left"
                  >
                    <Card
                      className={`rounded-[12px] border bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] transition-colors ${
                        isSelected ? "border-[#ba9156]" : "border-[#1717171a]"
                      }`}
                    >
                      <CardContent className="flex h-[75px] flex-col items-center justify-center gap-2 p-3">
                        <img
                          className="h-6 w-6"
                          alt={option.imageAlt}
                          src={option.imageSrc}
                        />
                        <span className="[font-family:'Roboto',Helvetica] text-center text-xs font-normal leading-[16.5px] text-black">
                          {option.label}
                        </span>
                      </CardContent>
                    </Card>
                  </button>
                );
              })}
            </div>
            <div className="mt-7 flex items-center">
              <div className="h-px flex-1 bg-[#1717171a]" />
              <div className="bg-[#f8f8f8] px-3 [font-family:'Poppins',Helvetica] text-sm font-normal leading-[18px] text-[#717182]">
                Or
              </div>
              <div className="h-px flex-1 bg-[#1717171a]" />
            </div>
            <p className="mt-4 text-center [font-family:'Roboto',Helvetica] text-base font-normal leading-[21px] tracking-[0] text-[#717182]">
              Don&apos;t have a Nano Clear Product?{" "}
              <button
                type="button"
                className="[font-family:'Roboto',Helvetica] text-[#ba9156]"
              >
                Skip this step
              </button>
            </p>
            <div className="flex-1 rounded-b-[24px]" />
          </section>
          <footer className="mt-8">
            <Button
              type="button"
              disabled
              className="h-auto min-h-[52px] w-full rounded-[999px] bg-[#ece9e9] px-6 py-3.5 [font-family:'Roboto',Helvetica] text-base font-semibold leading-6 text-black opacity-50 hover:bg-[#ece9e9]"
            >
              Continue
            </Button>
          </footer>
        </div>
      </section>
    </main>
  );
};
