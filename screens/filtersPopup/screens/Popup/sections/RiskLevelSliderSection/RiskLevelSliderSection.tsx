import { Slider } from "../../../../components/ui/slider";

const sliderLabels = ["0", "100"];

export const RiskLevelSliderSection = (): JSX.Element => {
  return (
    <section className="mt-[31px] w-full px-6">
      <div className="flex w-full max-w-[343px] flex-col gap-2">
        <header className="flex items-center">
          <h2 className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#929292]">
            RISK LEVEL
          </h2>
        </header>
        <div className="flex flex-col gap-1">
          <div className="flex w-full max-w-[277px] items-start justify-between px-1">
            {sliderLabels.map((label) => (
              <span
                key={label}
                className="[font-family:'Roboto',Helvetica] text-[13px] font-semibold leading-[19.5px] tracking-[0] text-white"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="ml-[7px] w-full max-w-[270px]">
            <Slider
              aria-label="Risk level"
              defaultValue={[0]}
              max={100}
              min={0}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
