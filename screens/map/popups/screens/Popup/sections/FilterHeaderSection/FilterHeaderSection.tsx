import { XIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";

const headerContent = {
  title: "Filter Watch Risk",
  resetLabel: "Reset all",
  closeAlt: "Close filter panel",
};

export const FilterHeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full items-center justify-between px-6 py-6">
      <h1 className="[font-family:'Oswald',Helvetica] text-[22px] font-medium leading-6 tracking-[0] text-[#f5efea]">
        {headerContent.title}
      </h1>
      <div className="flex items-center gap-4">
        <Button
          type="button"
          variant="ghost"
          className="h-auto p-0 [font-family:'Roboto',Helvetica] text-sm font-semibold leading-[21px] tracking-[0] text-[#ba9156] hover:bg-transparent hover:text-[#ba9156]/90"
        >
          {headerContent.resetLabel}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={headerContent.closeAlt}
          className="h-14 w-14 rounded-full border border-[#f5efea] bg-transparent text-[#f5efea] hover:bg-white/5 hover:text-[#f5efea]"
        >
          <XIcon className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
};
