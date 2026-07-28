import { Card, CardContent } from "../../../../components/ui/card";

const rangeInputs = [
  { id: "min", label: "Min" },
  { id: "max", label: "Max" },
];

const scaleLabels = [
  { id: "start", label: "0" },
  { id: "end", label: "100" },
];

export const IncidentVolumeSliderSection = (): JSX.Element => {
  return (
    <section className="mt-[26px] ml-6 w-full max-w-[343px]">
      <header className="mt-1.5 flex">
        <h2 className="-mt-px [font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
          INCIDENT VOLUME
        </h2>
      </header>
      <div className="mt-2.5 flex w-full max-w-[284px] gap-4">
        {rangeInputs.map((input) => (
          <Card
            key={input.id}
            className="h-[54px] flex-1 rounded-[14px] border border-solid border-[#2a2a2a] bg-[#222222] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
          >
            <CardContent className="flex h-full items-center px-[17px] pt-[17px] pb-px">
              <span className="[font-family:'Roboto',Helvetica] text-sm font-medium leading-[18px] text-[#c5c5c5]">
                {input.label}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 flex w-full max-w-[284px] flex-col gap-1">
        <div className="-mt-6 flex w-full max-w-[277px] items-start justify-between px-1">
          {scaleLabels.map((item) => (
            <span
              key={item.id}
              className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[19.5px] text-white"
            >
              {item.label}
            </span>
          ))}
        </div>
        <div className="ml-[7px] relative h-5 w-full max-w-[270px]">
          <div className="absolute left-0 top-1.5 h-2 w-full rounded-[33554400px] bg-[#272727]" />
          <div className="absolute left-0 top-1.5 h-2 w-full rounded-[33554400px] bg-[#c6a477] shadow-[0px_0px_12px_#c6a47766]" />
          <button
            type="button"
            aria-label="Minimum incident volume"
            className="absolute left-0 top-0 h-5 w-5 rounded-full border-[3px] border-solid border-[#c6a477] bg-white shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]"
          />
        </div>
      </div>
    </section>
  );
};
