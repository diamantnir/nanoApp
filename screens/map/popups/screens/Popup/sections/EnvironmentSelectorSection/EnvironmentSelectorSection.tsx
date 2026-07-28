import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../../components/ui/toggle-group";

const environmentOptions = [
  { value: "bars-clubs", label: "Bars & clubs" },
  { value: "restaurants", label: "Restaurants" },
  { value: "crowded-streets", label: "Crowded streets" },
  { value: "tourist-areas", label: "Tourist areas" },
];

export const EnvironmentSelectorSection = (): JSX.Element => {
  return (
    <section className="mt-[22px] flex w-full flex-col items-start gap-3 px-6">
      <header className="w-full">
        <h2 className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
          ENVIRONMENT
        </h2>
      </header>
      <ToggleGroup
        type="multiple"
        className="grid w-full grid-cols-2 justify-start gap-x-[10px] gap-y-[10px]"
        aria-label="Environment options"
      >
        {environmentOptions.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            aria-label={option.label}
            className="h-[42px] justify-start rounded-full border border-solid border-[#363636] bg-[#272727] px-[18px] [font-family:'Roboto',Helvetica] text-sm font-medium leading-[18px] tracking-[0] text-[#c5c5c5] hover:bg-[#2c2c2c] hover:text-[#e0e0e0] data-[state=on]:border-[#4a4a4a] data-[state=on]:bg-[#323232] data-[state=on]:text-white"
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </section>
  );
};
