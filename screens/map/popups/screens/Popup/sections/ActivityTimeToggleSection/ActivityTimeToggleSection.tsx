import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "../../../../components/ui/toggle-group";

const activityTimes = [
  { value: "night", label: "Night" },
  { value: "day", label: "Day" },
];

export const ActivityTimeToggleSection = (): JSX.Element => {
  const [selectedTime, setSelectedTime] = useState<string>("night");

  return (
    <section className="mt-[35px] flex w-full flex-col items-start gap-3 px-6">
<header className="flex min-h-[21px] w-full items-center">
<h2 className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
TIME OF ACTIVITY
        </h2>
</header>
<ToggleGroup
        type="single"
        value={selectedTime}
        onValueChange={(value) => {
          if (value) setSelectedTime(value);
        }}
        className="grid h-[55px] w-full max-w-[287px] grid-cols-2 gap-0 rounded-[33554400px] border border-solid border-[#2a2a2a] bg-[#222222] p-[7px] shadow-[inset_0px_2px_4px_#0000000d]"
        aria-label="Time of activity"
      >
{activityTimes.map((time) => {
          const isActive = selectedTime === time.value;

          return (
            <ToggleGroupItem
              key={time.value}
              value={time.value}
              aria-label={time.label}
              className=
            >
<span
                className={
                  isActive
                    ? "min-w-[35px] whitespace-nowrap text-center"
                    : "min-w-6 whitespace-nowrap text-center leading-[18px]"
                }
              >
{time.label}
              </span>
</ToggleGroupItem>
);
        })}
      </ToggleGroup>
</section>
);
};