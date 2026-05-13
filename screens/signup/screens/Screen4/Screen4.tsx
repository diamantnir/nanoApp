import { ChevronLeftIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const codeSlots = Array.from({ length: 6 }, (_, index) => ({
  id: `otp-slot-${index + 1}`,
}));

const progressSteps = Array.from({ length: 6 }, (_, index) => ({
  id: `progress-step-${index + 1}`,
}));

export const Screen4 = (): JSX.Element => {
  return (
    <main
      className="flex min-h-[852px] items-start bg-white p-2 overflow-hidden border border-solid border-gray-300"
      data-model-id="133:590"
    >
      <Card className="relative min-h-[882px] w-full max-w-[377px] rounded-[36px] border border-[#d4d4d8] bg-[#f8f8f8] shadow-[0px_4px_80px_17px_#5858581a] overflow-hidden">
        <CardContent className="flex h-full min-h-[882px] flex-col p-0">
          <header className="flex h-9 items-center justify-between px-8 pt-5">
            <div className="w-[29.2px] [font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
              9:41
            </div>
            <div className="flex h-3 w-[66px] items-center gap-1.5">
              <span className="block h-3 w-4 rounded-sm bg-black opacity-80" />
              <span className="block h-3 w-3.5 rounded-sm bg-black opacity-80" />
              <span className="flex h-3 flex-1 items-start rounded-[3px] border border-solid border-black pl-0.5 pr-1.5 pt-0.5 pb-px">
                <span className="block h-2 w-full rounded-[1px] bg-black" />
              </span>
            </div>
          </header>
          <section className="flex flex-1 flex-col px-8 pt-[46px]">
            <div className="mb-10 flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                className="h-auto w-auto p-0 text-black hover:bg-transparent hover:text-black"
                aria-label="Go back"
              >
                <ChevronLeftIcon className="h-6 w-6 stroke-[2.5]" />
              </Button>
              <div className="flex items-center gap-2">
                {progressSteps.map((step) => (
                  <span
                    key={step.id}
                    className="block h-1 w-6 rounded-full bg-[#b88b46]"
                  />
                ))}
              </div>
              <div className="w-6" aria-hidden="true" />
            </div>
            <section className="flex flex-col">
              <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                Enter the 6-digit code
              </h1>
              <p className="mt-2 [font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
                Sent to
              </p>
            </section>
            <section
              className="mt-9 grid grid-cols-6 gap-[12px]"
              aria-label="6 digit code input"
            >
              {codeSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="h-[55px] rounded-[10px] border border-solid border-[#16161626] bg-white"
                />
              ))}
            </section>
            <p className="mt-8 text-center [font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
              Resend code in 28s
            </p>
          </section>
          <footer className="flex justify-center pb-2">
            <div className="h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]" />
          </footer>
        </CardContent>
      </Card>
    </main>
  );
};
