import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const progressSteps = [
  { active: true },
  { active: true },
  { active: true },
  { active: true },
  { active: false },
  { active: false },
];

const formFields = [
  {
    id: "full-name",
    label: "What should we call you?",
    type: "text",
    defaultValue: "Full name",
    description: undefined,
  },
  {
    id: "email",
    label: "Your email address",
    type: "email",
    defaultValue: "name@example.com",
    description: "We'll send you a verification code",
  },
];

export const ElementWrapper = (): JSX.Element => {
  return (
    <main
      className="flex min-h-screen items-start justify-center bg-white p-2"
      data-model-id="133:447"
    >
      <Card className="w-full max-w-[393px] rounded-[38px] border border-[#d1d1d6] bg-[#f8f8f8] shadow-[0px_4px_80px_17px_#5858581a]">
        <CardContent className="flex min-h-[852px] flex-col p-0">
          <header className="flex h-9 items-center justify-between px-8 pt-5">
            <div className="min-w-[29.2px] [font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
              9:41
            </div>
            <div className="flex h-3 items-center gap-1.5">
              <div className="h-3 w-4 rounded-sm bg-black opacity-80" />
              <div className="h-3 w-3.5 rounded-sm bg-black opacity-80" />
              <div className="flex h-3 w-6 flex-1 items-start rounded-[3px] border border-black pl-0.5 pr-1.5 pt-0.5 pb-px">
                <div className="h-2 w-full rounded-[1px] bg-black" />
              </div>
            </div>
          </header>
          <section className="flex flex-1 flex-col px-8 pt-[42px]">
            <div className="mb-10 flex items-center gap-[72px]">
              <button
                type="button"
                aria-label="Go back"
                className="flex h-6 w-6 items-center justify-center text-[#201e1e]"
              >
                <svg
                  width="10"
                  height="18"
                  viewBox="0 0 10 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M8.5 1.5L1.5 9L8.5 16.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <nav aria-label="Progress" className="flex items-center gap-2">
                {progressSteps.map((step, index) => (
                  <span
                    key={`progress-step-${index}`}
                    className={`block h-1 rounded-full ${
                      step.active ? "w-6 bg-[#bd8a43]" : "w-2 bg-[#cfd2d8]"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </nav>
            </div>
            <form
              className="flex flex-col gap-7"
              aria-label="Profile setup form"
            >
              {formFields.map((field) => (
                <div key={field.id} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={field.id}
                      className="[font-family:'Oswald',Helvetica] text-[38px] font-normal leading-[1.05] tracking-[0] text-[#201e1e]"
                    >
                      {field.label}
                    </label>
                    {field.description ? (
                      <p className="[font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
                        {field.description}
                      </p>
                    ) : null}
                  </div>
                  <Input
                    id={field.id}
                    type={field.type}
                    defaultValue={field.defaultValue}
                    className="h-[46px] rounded-xl border-[#d4d4d4] bg-white px-[14px] [font-family:'Poppins',Helvetica] text-[14px] font-normal leading-normal tracking-[0] text-[#212121] shadow-none placeholder:text-[#212121]"
                  />
                </div>
              ))}
            </form>
          </section>
        </CardContent>
      </Card>
    </main>
  );
};
