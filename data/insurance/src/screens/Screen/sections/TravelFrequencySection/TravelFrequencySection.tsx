import { useState } from "react";
import { Button } from "../../../../components/ui/button";

const travelOptions = [
  {
    title: "Rarely",
    description: "They stay close to home",
  },
  {
    title: "A few trips a year",
    description: "Mostly short or domestic trips",
  },
  {
    title: "Often",
    description: "Including trips abroad",
  },
];

export const TravelFrequencySection = (): JSX.Element => {
  const [selectedOption, setSelectedOption] = useState("A few trips a year");

  return (
    <section className="flex w-full flex-col items-start gap-[19.08px]">
      <div className="flex min-h-[812.98px] w-full max-w-[375px] flex-col items-start gap-[17.18px] overflow-hidden rounded-[30.53px] border-[0.95px] border-solid border-[#141a191f] bg-white px-[19.08px] pb-[45.8px] pt-[55.34px]">
        <header className="flex w-full flex-[0_0_auto] items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            className="h-auto gap-[5.73px] p-0 text-[#626b68] hover:bg-transparent hover:text-[#626b68]"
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
            QUESTION 3 OF 5
          </span>
        </header>
        <div
          className="flex h-[3.82px] w-full items-start overflow-hidden rounded-[1.91px] bg-[#141a191a]"
          role="progressbar"
          aria-label="Question progress"
          aria-valuemin={0}
          aria-valuemax={5}
          aria-valuenow={3}
        >
          <div className="relative h-[3.82px] w-[167.94px] rounded-[1.91px] bg-[#004842]" />
        </div>
        <div className="flex w-full flex-[0_0_auto] flex-col items-start gap-[5.73px]">
          <p className="mt-[-0.95px] self-stretch [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#004842]">
            YOUR HABITS
          </p>
          <h1 className="self-stretch [font-family:'Oswald',Helvetica] text-[28.6px] font-light leading-[33.8px] tracking-[0] text-[#004842]">
            How often do you travel with your watches?
          </h1>
          <p className="self-stretch [font-family:'Roboto',Helvetica] text-[13.4px] font-light leading-[19.4px] tracking-[0] text-[#626b68]">
            Trips, hotels and airports are where most watches go missing, so
            travel weighs heavily on the price.
          </p>
        </div>
        <div
          className="flex w-full flex-[0_0_auto] flex-col items-start gap-[9.54px]"
          role="radiogroup"
          aria-label="Travel frequency"
        >
          {travelOptions.map((option) => {
            const isSelected = selectedOption === option.title;

            return (
              <Button
                key={option.title}
                type="button"
                variant="ghost"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedOption(option.title)}
                className={`h-auto w-full justify-start gap-[13.36px] overflow-hidden rounded-[17.18px] p-[15.27px] text-left hover:bg-[#00484214] ${
                  isSelected
                    ? "border-[1.43px] border-solid border-[#004842] bg-[#00484214]"
                    : "border-[1.43px] border-solid border-transparent bg-[#f5f6f4]"
                }`}
              >
                <span
                  className={`flex h-[19.08px] w-[19.08px] shrink-0 items-center justify-center rounded-full border-[1.43px] border-solid bg-white ${
                    isSelected ? "border-[#004842]" : "border-[#626b6880]"
                  }`}
                  aria-hidden="true"
                >
                  {isSelected && (
                    <span className="h-[9.54px] w-[9.54px] rounded-full bg-[#004842]" />
                  )}
                </span>
                <span className="flex min-w-0 flex-1 flex-col items-start gap-[1.91px]">
                  <span className="mt-[-0.95px] self-stretch [font-family:'Roboto',Helvetica] text-[14.3px] font-normal leading-[normal] tracking-[0] text-[#141a19]">
                    {option.title}
                  </span>
                  <span className="self-stretch [font-family:'Roboto',Helvetica] text-[12.4px] font-light leading-[normal] tracking-[0] text-[#626b68]">
                    {option.description}
                  </span>
                </span>
              </Button>
            );
          })}
        </div>
        <p className="self-stretch text-center [font-family:'Roboto',Helvetica] text-[11.5px] font-light leading-[normal] tracking-[0] text-[#626b68]">
          Tap an answer to continue
        </p>
      </div>
    </section>
  );
};
