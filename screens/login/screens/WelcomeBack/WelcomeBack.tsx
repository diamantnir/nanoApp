import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const accountCard = {
  title: "Rolex Submariner",
  subtitle: "Last secured: Today, 9:15 AM",
  image: "https://c.animaapp.com/mox7903t1z7moR/img/imagewithfallback.png",
};

const socialButtons = [
  {
    label: "Continue with Apple",
    icon: "https://c.animaapp.com/mox7903t1z7moR/img/icon-1.svg",
    alt: "Icon",
  },
];

export const WelcomeBack = (): JSX.Element => {
  return (
    <main
      className="flex min-h-screen w-full items-start justify-center bg-white p-0 sm:p-4"
      data-model-id="161:2089"
    >
      <section className="flex min-h-screen w-full max-w-[393px] rounded-[40px] border border-solid border-gray-300 bg-white sm:min-h-[890px] sm:overflow-hidden">
        <div className="flex w-full flex-col rounded-[32px] bg-[#f8f8f8] px-6 pb-10 pt-[14px] shadow-[0px_4px_80px_17px_#5858581a] sm:m-2 sm:min-h-[882px] sm:w-[377px]">
          <header className="flex flex-col">
            <div className="flex h-[23px] items-center">
              <p className="w-fit [font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] tracking-[0] text-black whitespace-nowrap">
                9:41
              </p>
            </div>
            <button
              type="button"
              aria-label="Go back"
              className="mt-[30px] inline-flex h-10 w-10 items-center justify-center rounded-full text-[#201e1e]"
            >
              <img
                className="h-10 w-10"
                alt="Container"
                src="https://c.animaapp.com/mox7903t1z7moR/img/container.svg"
              />
            </button>
          </header>
          <section className="mt-6 flex w-full flex-col">
            <div className="flex flex-col gap-2">
              <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                Welcome back, Maya
              </h1>
              <p className="[font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
                Enter your email to continue
              </p>
            </div>
            <Card className="mt-7 overflow-hidden rounded-2xl border border-solid border-[#17171714] bg-white p-px shadow-[0px_2px_12px_#0000000a]">
              <CardContent className="p-0">
                <div className="h-[140px] w-full bg-[linear-gradient(135deg,rgba(2,63,60,1)_0%,rgba(2,65,62,1)_13%,rgba(2,68,64,1)_25%,rgba(2,70,66,1)_38%,rgba(2,72,68,1)_50%,rgba(2,75,71,1)_63%,rgba(2,77,73,1)_75%,rgba(2,80,75,1)_88%,rgba(2,82,77,1)_100%)]">
                  <div
                    className="h-full w-full bg-cover bg-center opacity-40"
                    style={{ backgroundImage: `url(${accountCard.image})` }}
                  />
                </div>
                <div className="flex flex-col gap-0.5 px-5 pb-5 pt-4">
                  <h2 className="[font-family:'Poppins',Helvetica] text-[15px] font-semibold leading-[22px] tracking-[0] text-[#201e1e]">
                    {accountCard.title}
                  </h2>
                  <p className="[font-family:'Poppins',Helvetica] text-[13px] font-normal leading-[19px] tracking-[0] text-[#717182]">
                    {accountCard.subtitle}
                  </p>
                </div>
              </CardContent>
            </Card>
            <form className="mt-[26px] flex flex-col gap-5">
              <Input
                type="email"
                defaultValue="maya@example.com"
                aria-label="Email"
                className="h-[54px] rounded-[10px] border border-solid border-[#16161626] bg-white px-4 [font-family:'Poppins',Helvetica] text-sm font-normal tracking-[0] text-[#21212180] placeholder:text-[#21212180] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <Button
                type="submit"
                className="h-14 rounded-[50px] bg-[#ba9156] shadow-[0px_4px_14px_#ba91564c] hover:bg-[#ba9156]/90 [font-family:'Poppins',Helvetica] text-base font-semibold leading-6 tracking-[0] text-white"
              >
                Continue
              </Button>
            </form>
            <div className="relative mt-6 flex items-center justify-center">
              <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-[#1717171a]" />
              <span className="relative bg-[#f8f8f8] px-3 [font-family:'Poppins',Helvetica] text-xs font-normal leading-[18px] tracking-[0] text-[#717182]">
                or
              </span>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {socialButtons.map((button) => (
                <Button
                  key={button.label}
                  type="button"
                  className="h-[52px] rounded-[50px] bg-black px-6 hover:bg-black/90"
                >
                  <span className="flex items-center justify-center gap-2.5">
                    <img
                      className="h-[18px] w-[18px]"
                      alt={button.alt}
                      src={button.icon}
                    />
                    <span className="[font-family:'Poppins',Helvetica] text-sm font-semibold leading-5 tracking-[0] text-white">
                      {button.label}
                    </span>
                  </span>
                </Button>
              ))}
            </div>
            <p className="mt-[22px] text-center [font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0]">
              <span className="text-[#717182]">
                Don&#39;t have an account?{" "}
              </span>
              <button
                type="button"
                className="[font-family:'Poppins',Helvetica] text-[#ba9156]"
              >
                Create account
              </button>
            </p>
          </section>
        </div>
      </section>
    </main>
  );
};
