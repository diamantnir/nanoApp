import { ChevronLeftIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const progressSteps = [
  { id: 1, active: true },
  { id: 2, active: true },
  { id: 3, active: true },
  { id: 4, active: false },
];

export const Element = (): JSX.Element => {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-[#efefef] p-4"
      data-model-id="133:447"
    >
      <Card className="w-full max-w-[393px] rounded-[38px] border border-[#cfcfcf] bg-white p-[10px] shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
        <CardContent className="p-0">
          <section className="flex min-h-[852px] flex-col gap-5">
            <div className="flex-1 rounded-[30px] bg-[#f8f8f8] px-6 pb-8 pt-4">
              <header className="mb-10 flex h-9 items-center">
                <div className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
                  9:41
                </div>
              </header>
              <div className="mb-8 flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Go back"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1f1f1f] transition-colors hover:bg-black/5"
                >
                  <ChevronLeftIcon className="h-5 w-5" strokeWidth={2.25} />
                </button>
                <nav aria-label="Progress" className="flex items-center gap-2">
                  {progressSteps.map((step) => (
                    <span
                      key={step.id}
                      className={`block h-1 rounded-full ${
                        step.active ? "w-6 bg-[#b48743]" : "w-2 bg-[#c8ccd2]"
                      }`}
                    />
                  ))}
                </nav>
              </div>
              <section className="space-y-6">
                <div className="space-y-4">
                  <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                    What should we call you?
                  </h1>
                  <Input
                    defaultValue=""
                    placeholder="Full name"
                    className="h-[47px] rounded-[10px] border-[#16161626] bg-white px-4 [font-family:'Roboto',Helvetica] text-base font-normal text-[#212121] placeholder:text-[#21212180] focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <h2 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                      Your email address
                    </h2>
                    <p className="[font-family:'Roboto',Helvetica] text-base font-normal leading-5 tracking-[0] text-[#717182]">
                      We&apos;ll send you a verification code
                    </p>
                  </div>
                  <Input
                    type="email"
                    defaultValue=""
                    placeholder="name@example.com"
                    className="h-[47px] rounded-[10px] border-[#16161626] bg-white px-4 [font-family:'Roboto',Helvetica] text-base font-normal text-[#212121] placeholder:text-[#21212180] focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
              </section>
            </div>
            <footer className="px-5 pb-1">
              <Button
                type="button"
                disabled
                className="h-auto min-h-[52px] w-full rounded-[50px] bg-[#ece9e9] px-6 py-3.5 [font-family:'Roboto',Helvetica] text-base font-semibold leading-6 tracking-[0] text-black opacity-50 hover:bg-[#ece9e9]"
              >
                Continue
              </Button>
            </footer>
          </section>
        </CardContent>
      </Card>
    </main>
  );
};
