import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const navItems = [
  {
    label: "Home",
    icon: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon-3.svg",
  },
  {
    label: "Value",
    icon: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon.svg",
  },
  {
    label: "Watches",
    icon: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon-2.svg",
  },
  {
    label: "Profile",
    icon: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon-1.svg",
  },
];

export const Container = (): JSX.Element => {
  return (
    <footer className="w-full" data-model-id="306:3077">
      <div className="relative mx-auto w-full max-w-[393px] px-6 pb-0 pt-8">
        <Card className="overflow-visible rounded-t-[24px] rounded-b-none border-x-0 border-b-0 border-t-[1.19px] border-[#ece9e3] bg-white shadow-none">
          <CardContent className="relative px-6 pb-5 pt-[15px]">
            <nav
              aria-label="Bottom navigation"
              className="grid grid-cols-5 items-start"
            >
              <Button
                type="button"
                variant="ghost"
                className="h-auto flex-col gap-[3.99px] rounded-none px-0 py-0 hover:bg-transparent"
              >
                <img
                  className="h-[21.99px] w-[21.99px]"
                  alt="Home"
                  src={navItems[0].icon}
                />
                <span className="[font-family:'Roboto',Helvetica] text-[11px] font-normal leading-[16.5px] tracking-[0] text-neutral-500">
                  {navItems[0].label}
                </span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-auto flex-col gap-[3.99px] rounded-none px-0 py-0 hover:bg-transparent"
              >
                <img
                  className="h-[21.99px] w-[21.99px]"
                  alt="Value"
                  src={navItems[1].icon}
                />
                <span className="[font-family:'Roboto',Helvetica] text-[11px] font-normal leading-[16.5px] tracking-[0] text-neutral-500">
                  {navItems[1].label}
                </span>
              </Button>
              <div className="flex flex-col items-center justify-start">
                <img
                  className="mt-[-37px] h-[121px] w-[121px]"
                  alt="Live Map"
                  src="https://c.animaapp.com/mq8bqxij1aKtdk/img/link.svg"
                />
                <span className="-mt-6 [font-family:'Roboto',Helvetica] text-[11px] font-normal leading-[16.5px] tracking-[0] text-neutral-500">
                  Live Map
                </span>
              </div>
              <Button
                type="button"
                variant="ghost"
                className="h-auto flex-col gap-[3.99px] rounded-none px-0 py-0 hover:bg-transparent"
              >
                <img
                  className="h-[21.99px] w-[21.99px]"
                  alt="Watches"
                  src={navItems[2].icon}
                />
                <span className="[font-family:'Roboto',Helvetica] text-[11px] font-normal leading-[16.5px] tracking-[0] text-neutral-500">
                  {navItems[2].label}
                </span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-auto flex-col gap-[3.99px] rounded-none px-0 py-0 hover:bg-transparent"
              >
                <img
                  className="h-[21.99px] w-[21.99px]"
                  alt="Profile"
                  src={navItems[3].icon}
                />
                <span className="[font-family:'Roboto',Helvetica] text-[11px] font-normal leading-[16.5px] tracking-[0] text-neutral-500">
                  {navItems[3].label}
                </span>
              </Button>
            </nav>
          </CardContent>
        </Card>
      </div>
    </footer>
  );
};
