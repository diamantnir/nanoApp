import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../../components/ui/toggle-group";

const theftMethods = [
  { value: "wrist-snatch", label: "Wrist snatch" },
  { value: "distraction-grab", label: "Distraction grab" },
  { value: "e-bike-grab", label: "E-bike grab" },
  { value: "night-venue", label: "Night venue" },
];

export const ApplyFiltersButtonSection = (): JSX.Element => {
  return (
    <section className="mt-[74px] flex w-full flex-col items-start gap-3 px-6">
      <header className="w-full">
        <h2 className="[font-family:'Montserrat',Helvetica] text-sm font-semibold leading-[21px] tracking-[0] text-[#929292]">
          Theft Method
        </h2>
      </header>
      <ToggleGroup
        type="multiple"
        className="grid w-full grid-cols-2 justify-start gap-x-[10px] gap-y-[10px]"
        aria-label="Theft Method"
      >
        {theftMethods.map((method) => (
          <ToggleGroupItem
            key={method.value}
            value={method.value}
            aria-label={method.label}
            className="h-[42px] justify-center rounded-full border border-solid border-[#363636] bg-[#272727] px-[18px] [font-family:'Montserrat',Helvetica] text-[13px] font-medium leading-[19.5px] tracking-[0] text-[#c5c5c5] data-[state=on]:bg-[#272727] data-[state=on]:text-[#c5c5c5]"
          >
            {method.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </section>
  );
};
