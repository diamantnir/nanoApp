import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const storageOptions = [
  {
    id: "safe",
    title: "In a safe",
    description: "A home safe or a bank vault",
  },
  {
    id: "not-safe",
    title: "Not in a safe",
    description: "A drawer, a watch box or a case",
  },
];

export const WatchStorageSection = (): JSX.Element => {
  const [selectedStorage, setSelectedStorage] = useState("safe");

  return (
    <section className="flex w-full items-start">
      <Card className="flex min-h-[812.98px] w-full max-w-[375px] flex-col overflow-hidden rounded-[30.53px] border-[0.95px] border-solid border-[#141a191f] bg-white shadow-none">
        <CardContent className="flex min-h-[812.98px] flex-col items-start gap-[17.18px] px-[19.08px] pb-[45.8px] pt-[55.34px]">
          <header className="flex w-full flex-[0_0_auto] items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              className="inline-flex h-auto items-center gap-[5.73px] p-0 text-[#626b68] hover:bg-transparent hover:text-[#626b68]"
            >
              <img
                className="h-[15.27px] w-[15.27px]"
                alt="Icon back"
                src="https://c.animaapp.com/iiInNomrKn4YFeca_aRZxg/img/icon-back.svg"
              />
              <span className="mt-[-0.82px] [font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-[normal] tracking-[0]">
                Back
              </span>
            </Button>
            <span className="[font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#626b68]">
              QUESTION 5 OF 5
            </span>
          </header>
          <div
            className="flex h-[3.82px] w-full items-start overflow-hidden rounded-[1.91px] bg-[#141a191a]"
            aria-label="Question progress: 5 of 5"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={5}
          >
            <div className="relative h-[3.82px] w-[279.58px] rounded-[1.91px] bg-[#004842]" />
          </div>
          <div className="flex w-full flex-[0_0_auto] flex-col items-start gap-[5.73px]">
            <p className="mt-[-0.95px] w-full [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#004842]">
              YOUR HABITS
            </p>
            <h1 className="w-full [font-family:'Oswald',Helvetica] text-[28.6px] font-light leading-[33.8px] tracking-[0] text-[#004842]">
              Where are they kept when you are not wearing them?
            </h1>
            <p className="w-full [font-family:'Roboto',Helvetica] text-[13.4px] font-light leading-[19.4px] tracking-[0] text-[#626b68]">
              Secure storage at home is one of the simplest ways to bring a
              premium down.
            </p>
          </div>
          <div className="flex w-full flex-[0_0_auto] flex-col items-start gap-[9.54px] overflow-hidden">
            {storageOptions.map((option) => {
              const isSelected = selectedStorage === option.id;

              return (
                <Button
                  key={option.id}
                  type="button"
                  variant="ghost"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStorage(option.id)}
                  className={`flex h-auto w-full items-center justify-start gap-[13.36px] overflow-hidden rounded-[17.18px] p-[15.27px] text-left hover:text-inherit ${
                    isSelected
                      ? "border-[1.43px] border-solid border-[#004842] bg-[#00484214] hover:bg-[#00484214]"
                      : "border-[1.43px] border-solid border-transparent bg-[#f5f6f4] hover:bg-[#f5f6f4]"
                  }`}
                >
                  <span
                    className={`flex h-[19.08px] w-[19.08px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.43px] border-solid bg-white ${
                      isSelected ? "border-[#004842]" : "border-[#626b6880]"
                    }`}
                  >
                    {isSelected && (
                      <span className="h-[9.54px] w-[9.54px] rounded-full bg-[#004842]" />
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col items-start gap-[1.91px]">
                    <span className="mt-[-0.95px] w-full [font-family:'Roboto',Helvetica] text-[14.3px] font-normal leading-[normal] tracking-[0] text-[#141a19]">
                      {option.title}
                    </span>
                    <span className="w-full [font-family:'Roboto',Helvetica] text-[12.4px] font-light leading-[normal] tracking-[0] text-[#626b68]">
                      {option.description}
                    </span>
                  </span>
                </Button>
              );
            })}
          </div>
          <p className="w-full text-center [font-family:'Roboto',Helvetica] text-[11.5px] font-light leading-[normal] tracking-[0] text-[#626b68]">
            Tap an answer to continue
          </p>
        </CardContent>
      </Card>
    </section>
  );
};
