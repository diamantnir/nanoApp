import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../../components/ui/toggle-group";

const activityTimes = [
  { value: "night", label: "Night" },
  { value: "day", label: "Day" },
];

export const ActivityTimeToggleSection = (): JSX.Element => {
  return (
    <section className="mt-[35px] flex w-full flex-col items-start gap-3 px-6">
      <header className="w-full">
        <h2 className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
          TIME OF ACTIVITY
        </h2>
      </header>
      <ToggleGroup
        type="single"
        defaultValue="night"
        aria-label="Time of activity"
        className="grid w-full max-w-[287px] grid-cols-2 rounded-[33554400px] border border-solid border-[#2a2a2a] bg-[#222222] p-[7px] shadow-[inset_0px_2px_4px_#0000000d]"
      >
        {activityTimes.map((item) => {
          const isActive = item.value === "night";

          return (
            <ToggleGroupItem
              key={item.value}
              value={item.value}
              aria-label={item.label}
              className="h-[41px] rounded-[33554400px] border-0 px-0 data-[state=on]:bg-[#3f3f3f] data-[state=on]:text-white data-[state=on]:shadow-[0px_0px_15px_#31313166] data-[state=off]:bg-transparent data-[state=off]:text-[#c5c5c5]"
            >
              <span
                className={`[font-family:'Roboto',Helvetica] text-sm leading-[21px] tracking-[0] whitespace-nowrap ${
                  isActive ? "font-semibold" : "font-medium"
                }`}
              >
                {item.label}
              </span>
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </section>
  );
};
