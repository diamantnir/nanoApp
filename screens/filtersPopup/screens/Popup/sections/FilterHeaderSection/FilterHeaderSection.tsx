import { Button } from "../../../../components/ui/button";

const headerActions = {
  title: "Filter Watch Risk",
  resetLabel: "Reset all",
  closeIcon: "https://c.animaapp.com/mqxe9z0pBc791K/img/button.svg",
};

export const FilterHeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full items-center justify-between px-6 py-6">
      <h2 className="[font-family:'Oswald',Helvetica] font-medium text-[#f5efea] text-[22px] tracking-[0] leading-6 whitespace-nowrap">
        {headerActions.title}
      </h2>
      <div className="flex items-center gap-4">
        <Button
          type="button"
          variant="ghost"
          className="h-auto p-0 hover:bg-transparent [font-family:'Roboto',Helvetica] font-semibold text-[#ba9156] text-sm leading-[21px]"
        >
          {headerActions.resetLabel}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-14 w-14 rounded-full p-0 hover:bg-transparent"
          aria-label="Close filter"
        >
          <img
            className="h-14 w-14"
            alt="Close filter"
            src={headerActions.closeIcon}
          />
        </Button>
      </div>
    </header>
  );
};
