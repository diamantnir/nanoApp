import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";

const options = [
  { id: "yes", label: "Yes, I do" },
  { id: "not-yet", label: "Not yet" },
];

const progressDots = [
  { id: 1, active: true },
  { id: 2, active: true },
  { id: 3, active: false },
  { id: 4, active: false },
  { id: 5, active: false },
];

export const ElementScreen = (): JSX.Element => {
  const [selectedOption, setSelectedOption] = useState<string>("");

  return (
    <main
      className="flex min-h-screen items-start justify-center bg-white p-2"
      data-model-id="133:241"
    >
      <section className="w-full max-w-[393px] overflow-hidden rounded-[38px] border border-[#cfcfd3] bg-[#f8f8f8] shadow-[0px_4px_80px_17px_#5858581a]">
        <header className="flex h-11 items-center px-8 pt-4">
          <time className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
            9:41
          </time>
        </header>
        <div className="flex min-h-[calc(100vh-32px)] flex-col px-8 pb-10 pt-8 sm:min-h-[850px]">
          <div className="mb-10 flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              className="h-auto p-0 text-[#201e1e] hover:bg-transparent hover:text-[#201e1e]"
              aria-label="Go back"
            >
              <svg
                width="11"
                height="18"
                viewBox="0 0 11 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M9.5 1.5L2 9L9.5 16.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
            <nav aria-label="Progress" className="flex items-center gap-2">
              {progressDots.map((dot) => (
                <span
                  key={dot.id}
                  className={
                    dot.active
                      ? "h-1 w-6 rounded-full bg-[#b78a49]"
                      : "h-1 w-2 rounded-full bg-[#c9ccd2]"
                  }
                />
              ))}
            </nav>
            <div className="w-[11px]" aria-hidden="true" />
          </div>
          <section className="max-w-[310px]">
            <h1 className="[font-family:'Oswald',Helvetica] text-[36px] font-normal leading-[1] tracking-[0] text-[#201e1e]">
              Do you own any
              <br />
              Nano Clear products?
            </h1>
            <p className="mt-3 [font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
              This helps us tailor your experience
            </p>
          </section>
          <RadioGroup
            value={selectedOption}
            onValueChange={setSelectedOption}
            className="mt-10 grid gap-4"
          >
            {options.map((option) => {
              const isSelected = selectedOption === option.id;

              return (
                <label
                  key={option.id}
                  htmlFor={option.id}
                  className="block cursor-pointer"
                >
                  <Card className="rounded-2xl border border-[#1717171a] bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]">
                    <CardContent className="flex items-center justify-between p-6">
                      <span className="[font-family:'Poppins',Helvetica] text-[16px] font-semibold leading-6 tracking-[0] text-[#201e1e]">
                        {option.label}
                      </span>
                      <RadioGroupItem
                        id={option.id}
                        value={option.id}
                        className={`h-6 w-6 border ${isSelected ? "border-[#b78a49] text-[#b78a49]" : "border-gray-300 text-[#b78a49]"}`}
                      />
                    </CardContent>
                  </Card>
                </label>
              );
            })}
          </RadioGroup>
          <div className="mt-auto flex justify-center pt-10">
            <div className="h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]" />
          </div>
        </div>
      </section>
    </main>
  );
};
