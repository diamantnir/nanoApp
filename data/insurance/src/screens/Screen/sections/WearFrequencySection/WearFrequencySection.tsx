import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  RadioGroup,
  RadioGroupItem,
} from "../../../../components/ui/radio-group";

const wearFrequencyOptions = [
  {
    value: "rarely",
    title: "Rarely",
    description: "Mostly kept at home",
  },
  {
    value: "few-times-a-week",
    title: "A few times a week",
    description: "For work, dinners and weekends",
  },
  {
    value: "every-day",
    title: "Every day",
    description: "On the wrist from morning to night",
  },
];

export const WearFrequencySection = (): JSX.Element => {
  const [selectedFrequency, setSelectedFrequency] =
    useState("few-times-a-week");

  return (
    <main className="flex w-full flex-col items-center gap-[19.08px]">
      <Card className="w-full max-w-[375px] overflow-hidden rounded-[30.53px] border-[0.95px] border-solid border-[#141a191f] bg-white shadow-none">
        <CardContent className="flex min-h-[812.98px] flex-col items-start gap-[17.18px] px-[19.08px] pb-[45.8px] pt-[55.34px]">
          <header className="flex w-full items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              className="h-auto gap-[5.73px] p-0 text-[#626b68] hover:bg-transparent hover:text-[#626b68]"
              onClick={() => window.history.back()}
              aria-label="Go back"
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
            <span className="[font-family:'Roboto',Helvetica] whitespace-nowrap text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#626b68]">
              QUESTION 4 OF 5
            </span>
          </header>
          <div
            className="flex h-[3.82px] w-full items-start overflow-hidden rounded-[1.91px] bg-[#141a191a]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={4}
            aria-label="Question progress"
          >
            <div className="relative h-[3.82px] w-[66.27%] rounded-[1.91px] bg-[#004842]" />
          </div>
          <section className="flex w-full flex-col items-start gap-[5.73px]">
            <p className="mt-[-0.95px] w-full [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#004842]">
              YOUR HABITS
            </p>
            <h1 className="w-full [font-family:'Oswald',Helvetica] text-[28.6px] font-light leading-[33.8px] tracking-[0] text-[#004842]">
              How often do you wear them?
            </h1>
            <p className="w-full [font-family:'Roboto',Helvetica] text-[13.4px] font-light leading-[19.4px] tracking-[0] text-[#626b68]">
              A watch on the wrist is exposed to more risk than one that stays
              at home.
            </p>
          </section>
          <RadioGroup
            value={selectedFrequency}
            onValueChange={setSelectedFrequency}
            className="flex w-full flex-col items-start gap-[9.54px]"
            aria-label="How often do you wear your watch?"
          >
            {wearFrequencyOptions.map((option) => {
              const isSelected = selectedFrequency === option.value;

              return (
                <label
                  key={option.value}
                  htmlFor={option.value}
                  className={`flex w-full cursor-pointer items-center gap-[13.36px] overflow-hidden rounded-[17.18px] p-[15.27px] ${
                    isSelected
                      ? "border-[1.43px] border-solid border-[#004842] bg-[#00484214]"
                      : "border-[1.43px] border-solid border-transparent bg-[#f5f6f4]"
                  }`}
                >
                  <RadioGroupItem
                    id={option.value}
                    value={option.value}
                    className="h-[19.08px] w-[19.08px] border-[1.43px] border-[#626b6880] bg-white text-[#004842] shadow-none data-[state=checked]:border-[#004842]"
                  />
                  <span className="flex min-w-0 flex-1 flex-col items-start gap-[1.91px]">
                    <span className="mt-[-0.95px] w-full [font-family:'Roboto',Helvetica] text-[14.3px] font-normal leading-[normal] tracking-[0] text-[#141a19]">
                      {option.title}
                    </span>
                    <span className="w-full [font-family:'Roboto',Helvetica] text-[12.4px] font-light leading-[normal] tracking-[0] text-[#626b68]">
                      {option.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </RadioGroup>
          <p className="w-full text-center [font-family:'Roboto',Helvetica] text-[11.5px] font-light leading-[normal] tracking-[0] text-[#626b68]">
            Tap an answer to continue
          </p>
        </CardContent>
      </Card>
    </main>
  );
};
