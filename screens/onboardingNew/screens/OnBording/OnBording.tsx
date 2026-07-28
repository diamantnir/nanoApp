import { Button } from "../../components/ui/button";

const actions = [
  {
    label: "Create Collector Account",
    variant: "primary",
  },
  {
    label: "Member Log In",
    variant: "secondary",
  },
] as const;

export const OnBording = (): JSX.Element => {
  return (
    <main
      className="relative min-h-screen w-full overflow-x-hidden bg-[#131313]"
      data-model-id="267:4010"
    >
      <section className="mx-auto flex min-h-screen w-full max-w-[393px] flex-col bg-[#131313] text-white">
        <header className="relative z-20 flex h-[44px] items-end justify-between px-6 pb-[10px] pt-3">
          <div className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-none tracking-[0.23px]">
            9:41
          </div>
          <img
            className="h-4 w-[68px]"
            alt="Connections"
            src="https://c.animaapp.com/mq7nqaxy6Lnpkt/img/connections.svg"
          />
        </header>
        <section className="relative flex-1 overflow-hidden rounded-t-[44px]">
          <div className="absolute inset-0">
            <div className="h-full w-full bg-[url(https://c.animaapp.com/mq7nqaxy6Lnpkt/img/image--luxury-watch-.png)] bg-cover bg-center opacity-60" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.34)_30%,rgba(0,0,0,0.18)_55%,rgba(0,0,0,0.52)_78%,rgba(0,0,0,0.82)_100%)]" />
          <div className="relative z-10 flex h-full flex-col items-center px-6 pb-16 pt-14">
            <div className="mt-6 flex w-full justify-center">
              <div
                className="h-[36px] w-[202.49px] bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage:
                    "url(https://c.animaapp.com/mq7nqaxy6Lnpkt/img/image--nano-clear-logo-.png)",
                }}
                aria-label="Nano Clear"
              />
            </div>
            <div className="flex-1" />
            <div className="mb-10 flex w-full justify-center">
              <h1 className="max-w-[320px] text-center [font-family:'Oswald',Helvetica] text-[36px] font-medium leading-[1.05] tracking-[0] text-white sm:text-[40px]">
                Renew &amp; Protect
                <br />
                Your Luxury Watch
              </h1>
            </div>
            <nav
              className="flex w-full flex-col gap-4"
              aria-label="Onboarding actions"
            >
              {actions.map((action) => {
                const isPrimary = action.variant === "primary";

                return (
                  <Button
                    key={action.label}
                    type="button"
                    className={
                      isPrimary
                        ? "h-auto min-h-[60px] w-full rounded-full bg-[#ba9156] px-6 py-[18px] [font-family:'Roboto',Helvetica] text-lg font-semibold leading-6 text-white shadow-[0px_4px_14px_#ba91564c] hover:bg-[#ba9156]/90"
                        : "h-auto min-h-[60px] w-full rounded-full border border-white bg-transparent px-6 py-[18px] [font-family:'Roboto',Helvetica] text-lg font-semibold leading-6 text-white hover:bg-white/10"
                    }
                    variant="ghost"
                  >
                    {action.label}
                  </Button>
                );
              })}
            </nav>
          </div>
        </section>
      </section>
    </main>
  );
};
