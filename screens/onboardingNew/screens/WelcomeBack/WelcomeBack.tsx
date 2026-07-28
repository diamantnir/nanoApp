import { ChevronLeftIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Separator } from "../../components/ui/separator";

const authActions = [
  {
    id: "primary",
    label: "Continue",
    className:
      "h-14 w-full rounded-[50px] bg-[#ba9156] text-white hover:bg-[#ba9156]/90 [font-family:'Roboto',Helvetica] text-base font-semibold leading-5",
  },
  {
    id: "apple",
    label: "Continue with Apple",
    className:
      "h-[52px] w-full rounded-[50px] bg-black text-white hover:bg-black/90 [font-family:'Roboto',Helvetica] text-base font-semibold leading-5",
  },
];

export const WelcomeBack = (): JSX.Element => {
  return (
    <main
      className="relative flex min-h-screen items-center justify-center bg-white p-2"
      data-model-id="161:2089"
    >
      <Card className="w-full max-w-[375px] overflow-hidden rounded-[40px] border border-[#d1d1d6] bg-[#f8f8f8] shadow-[0px_4px_80px_17px_#5858581a]">
        <CardContent className="flex min-h-[860px] flex-col px-8 pb-10 pt-6">
          <header className="mb-[38px] flex items-center">
            <div className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
              9:41
            </div>
          </header>
          <div className="mb-[38px]">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full p-0 text-[#201e1e] hover:bg-transparent hover:text-[#201e1e]"
              aria-label="Go back"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </Button>
          </div>
          <section className="mx-auto w-full max-w-[329px]">
            <header className="mb-8">
              <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                Welcome back
              </h1>
              <p className="mt-2 [font-family:'Roboto',Helvetica] text-base font-normal leading-5 tracking-[0] text-[#717182]">
                Enter your email to continue
              </p>
            </header>
            <form className="flex flex-col gap-5">
              <div>
                <Input
                  defaultValue="maya@example.com"
                  className="h-[54px] rounded-[10px] border-[#16161626] bg-white px-4 [font-family:'Roboto',Helvetica] text-base font-normal leading-normal tracking-[0] text-[#212121] placeholder:text-[#21212180]"
                  aria-label="Email address"
                />
              </div>
              {authActions.map((action) => (
                <Button
                  key={action.id}
                  type="button"
                  className={`h-auto ${action.className}`}
                >
                  {action.label}
                </Button>
              ))}

              <div className="relative flex items-center justify-center py-1">
                <Separator className="bg-[#1717171a]" />
                <span className="absolute bg-[#f8f8f8] px-3 [font-family:'Roboto',Helvetica] text-base font-normal leading-5 tracking-[0] text-[#717182]">
                  Or
                </span>
              </div>
              <p className="[font-family:'Roboto',Helvetica] pt-1 text-center text-sm font-normal leading-[21px] tracking-[0]">
                <span className="text-[#717182]">
                  Don&#39;t have an account?{" "}
                </span>
                <button type="button" className="text-[#ba9156]">
                  Create account
                </button>
              </p>
            </form>
          </section>
        </CardContent>
      </Card>
    </main>
  );
};
