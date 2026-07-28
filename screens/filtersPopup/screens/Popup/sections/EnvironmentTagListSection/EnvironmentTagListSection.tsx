import { Badge } from "../../../../components/ui/badge";

const environmentTags = [
  "Bars & clubs",
  "Restaurants",
  "Crowded streets",
  "Tourist areas",
];

export const EnvironmentTagListSection = (): JSX.Element => {
  return (
    <section className="mt-[22px] flex w-full flex-col items-start gap-3 px-6">
      <header className="w-full">
        <h2 className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
          ENVIRONMENT
        </h2>
      </header>
      <div className="flex w-full max-w-[343px] flex-wrap gap-[10px]">
        {environmentTags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="h-[42px] rounded-full border border-solid border-[#363636] bg-[#272727] px-[18px] py-0 [font-family:'Roboto',Helvetica] text-sm font-medium leading-[18px] text-[#c5c5c5] hover:bg-[#272727]"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </section>
  );
};
