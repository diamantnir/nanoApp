import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";

const locationOptions = ["Any area"];

export const LocationDropdownSection = (): JSX.Element => {
  return (
    <section className="ml-6 flex w-full max-w-[343px] flex-col items-start gap-3">
      <header className="w-full">
        <h2 className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
          LOCATION
        </h2>
      </header>
      <Select defaultValue={locationOptions[0]}>
        <SelectTrigger className="h-[48px] w-full rounded-[14px] border border-[#2a2a2a] bg-[#222222] px-4 py-0 text-left shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] [&>svg]:h-[18px] [&>svg]:w-[18px] [&>svg]:text-[#8f8f8f]">
          <SelectValue
            placeholder="Any area"
            className="[font-family:'Roboto',Helvetica] text-sm font-medium leading-[18px] text-[#c5c5c5]"
          />
        </SelectTrigger>
        <SelectContent className="border-[#2a2a2a] bg-[#222222] text-[#c5c5c5]">
          {locationOptions.map((option) => (
            <SelectItem
              key={option}
              value={option}
              className="[font-family:'Roboto',Helvetica] text-sm font-medium"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </section>
  );
};
