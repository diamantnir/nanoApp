import { Card, CardContent } from "../../../../components/ui/card";

const rangeFields = [{ label: "Min" }, { label: "Max" }];

const rangeLabels = [
  { value: "0", align: "start" },
  { value: "100", align: "end" },
];

export const IncidentVolumeSliderSection = (): JSX.Element => {
  return (
    <section className="mt-[26px] w-full px-6">
      <div className="w-full max-w-[343px]">
        <header className="mt-1.5 flex">
          <h2 className="-mt-px [font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
            INCIDENT VOLUME
          </h2>
        </header>
        <div className="mt-2.5 grid w-full max-w-[284px] grid-cols-2 gap-4">
          {rangeFields.map((field) => (
            <Card
              key={field.label}
              className="rounded-[14px] border border-solid border-[#2a2a2a] bg-[#222222] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
            >
              <CardContent className="flex h-[54px] items-center px-[17px] py-0">
                <span className="[font-family:'Roboto',Helvetica] text-sm font-medium leading-[18px] text-[#c5c5c5]">
                  {field.label}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-2 w-full max-w-[284px]">
          <div className="flex items-start justify-between px-1">
            {rangeLabels.map((label) => (
              <span
                key={label.value}
                className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[19.5px] text-white"
              >
                {label.value}
              </span>
            ))}
          </div>
          <div className="mt-1.5 ml-[7px] w-full max-w-[270px]">
            <div className="relative h-2 rounded-[33554400px] bg-[#272727]">
              <div className="h-full w-full rounded-[33554400px] bg-[#c6a477] shadow-[0px_0px_12px_#c6a47766]" />
              <button
                type="button"
                aria-label="Minimum incident volume"
                className="absolute left-0 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-solid border-[#c6a477] bg-white shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
