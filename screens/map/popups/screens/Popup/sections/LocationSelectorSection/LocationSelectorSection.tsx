import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";

export const LocationSelectorSection = (): JSX.Element => {
  const locationOptions = [{ value: "any-area", label: "Any area" }];

  return (
    <>
      <p className="mb-3 ml-6 [font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
        LOCATION
      </p>
      <section className="ml-6 w-full max-w-[343px]">
        <Select defaultValue={locationOptions[0].value}>
          <SelectTrigger
            aria-label="Location"
            className="h-[48px] w-full rounded-[14px] border border-[#2a2a2a] bg-[#222222] px-4 text-left shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] [font-family:'Roboto',Helvetica] text-sm font-medium leading-[18px] text-[#c5c5c5] focus:ring-0 focus:ring-offset-0"
          >
            <SelectValue placeholder="Any area" />
          </SelectTrigger>
          <SelectContent className="border-[#2a2a2a] bg-[#222222] text-[#c5c5c5]">
            {locationOptions.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className="[font-family:'Roboto',Helvetica] text-sm font-medium"
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </section>
    </>
  );
};
