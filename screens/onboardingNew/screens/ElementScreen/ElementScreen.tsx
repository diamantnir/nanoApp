import { ChevronLeftIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const otpSlots = Array.from({ length: 6 });

const progressSegments = [
  { active: true },
  { active: true },
  { active: true },
  { active: true },
];

export const ElementScreen = (): JSX.Element => {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-[#f3f3f3] p-4"
      data-model-id="133:590"
    >
      <Card className="w-full max-w-[394px] rounded-[38px] border border-[#cfcfcf] bg-[#f8f8f8] shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
        <CardContent className="flex min-h-[852px] flex-col p-0">
          <section className="flex flex-1 flex-col rounded-[38px] bg-[#f8f8f8] p-8 pb-6">
            <header className="mb-10 flex items-center justify-between">
              <p className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] tracking-[0] text-black">
                9:41
              </p>
              <div aria-hidden="true" className="w-6" />
            </header>
            <div className="mb-8 flex items-center justify-between">
              <button
                type="button"
                aria-label="Go back"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#201e1e] transition-colors hover:bg-black/5"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2">
                {progressSegments.map((segment, index) => (
                  <span
                    key={`progress-${index}`}
                    className={`block h-1 w-6 rounded-full ${
                      segment.active ? "bg-[#ba9156]" : "bg-[#d7c3a1]"
                    }`}
                  />
                ))}
              </div>
              <div aria-hidden="true" className="w-10" />
            </div>
            <section className="px-1">
              <h1 className="[font-family:'Oswald',Helvetica] text-[28px] font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                Enter the 6-digit code
              </h1>
              <p className="mt-1 [font-family:'Roboto',Helvetica] text-base font-normal leading-5 tracking-[0] text-[#717182]">
                Sent to <span className="font-semibold">[number]</span>
              </p>
              <div className="mt-10 grid grid-cols-6 gap-3">
                {otpSlots.map((_, index) => (
                  <div
                    key={`otp-slot-${index}`}
                    className="h-[55px] rounded-[12px] border border-[#d8d8d8] bg-[#f8f8f8]"
                  />
                ))}
              </div>
              <p className="mt-8 text-center [font-family:'Roboto',Helvetica] text-base font-normal leading-5 tracking-[0] text-[#717182]">
                Resend code in 28s
              </p>
            </section>
            <div className="flex-1" />
          </section>
          <footer className="px-[30px] pb-10">
            <Button
              type="button"
              className="h-auto min-h-[52px] w-full rounded-full bg-[#ba9156] px-6 py-3.5 [font-family:'Roboto',Helvetica] text-base font-semibold leading-6 tracking-[0] text-white hover:bg-[#ba9156]/90"
            >
              Enter The App
            </Button>
          </footer>
        </CardContent>
      </Card>
    </main>
  );
};
