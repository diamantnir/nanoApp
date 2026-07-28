import { slider } from "../../../../components/ui/slider";

const Slider = slider;

const rangeLabels = ["0", "100"];

export const RiskLevelSliderSection = (): JSX.Element => {
  return (
    <section className="mt-[31px] w-full px-6">
      <div className="flex w-full max-w-[343px] flex-col gap-3">
        <header>
          <h2 className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
            RISK LEVEL
          </h2>
        </header>
        <div className="flex flex-col gap-2">
          <div className="flex w-full items-start justify-between px-[1px]">
            {rangeLabels.map((label) => (
              <span
                key={label}
                className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[19.5px] tracking-[0] text-white"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="px-[7px]">
            <Slider
              defaultValue={[0, 100]}
              min={0}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
