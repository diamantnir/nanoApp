import { ChevronRightIcon, SearchIcon } from "lucide-react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Switch } from "../../../../components/ui/switch";

const headerContent = {
  title: "Travel Mode Off",
  description: "Reminders, and awareness tools.",
  searchPlaceholder: "SearchIcon city, district or area",
};

export const RiskListHeaderSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-5 pt-[51px]">
      <div className="flex w-full flex-col gap-3">
        <Card className="w-full rounded-[20px] border border-white/10 bg-white/[0.05] shadow-none backdrop-blur-none">
          <CardContent className="flex min-h-[76px] items-center justify-between px-5 py-[15px]">
            <header className="flex min-w-0 flex-1 flex-col">
              <h2 className="[font-family:'Oswald',Helvetica] text-xl font-medium leading-[27px] tracking-[-0.44px] text-white">
                {headerContent.title}
              </h2>
              <p className="[font-family:'Roboto',Helvetica] text-[13px] font-normal leading-[21.1px] tracking-[-0.08px] text-[#8f8f8f]">
                {headerContent.description}
              </p>
            </header>
            <Switch
              aria-label={headerContent.title}
              checked={false}
              className="data-[state=checked]:bg-[#3f3f3f] data-[state=unchecked]:bg-[#3f3f3f]"
            />
          </CardContent>
        </Card>
        <Card className="w-full rounded-2xl border border-white/10 bg-white/[0.05] shadow-none">
          <CardContent className="p-0">
            <button
              type="button"
              aria-label={headerContent.searchPlaceholder}
              className="flex min-h-[57px] w-full items-center gap-3 px-4 py-4 text-left"
            >
              <SearchIcon className="h-5 w-5 shrink-0 text-[#b89a60]" />
              <span className="[font-family:'Roboto',Helvetica] flex-1 text-[15px] font-normal leading-none tracking-[0] text-[#f9f9f9]/35">
                {headerContent.searchPlaceholder}
              </span>
              <ChevronRightIcon className="h-4 w-4 shrink-0 text-[#b89a60]" />
            </button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
