import { InsuranceEstimateSection } from "./sections/InsuranceEstimateSection/InsuranceEstimateSection";
import { InsuranceOverviewSection } from "./sections/InsuranceOverviewSection";
import { ResidenceLocationSection } from "./sections/ResidenceLocationSection";
import { TravelFrequencySection } from "./sections/TravelFrequencySection";
import { WatchCollectionSection } from "./sections/WatchCollectionSection";
import { WatchStorageSection } from "./sections/WatchStorageSection";
import { WearFrequencySection } from "./sections/WearFrequencySection/WearFrequencySection";

export const Screen = (): JSX.Element => {
  return (
    <main className="flex w-full min-w-0 flex-col" data-model-id="985:13585">
      <div className="w-full min-w-0 overflow-x-auto">
        <div className="flex w-max min-w-full items-start gap-10">
          <InsuranceOverviewSection />
          <WatchCollectionSection />
          <ResidenceLocationSection />
          <TravelFrequencySection />
          <WearFrequencySection />
          <WatchStorageSection />
          <InsuranceEstimateSection />
        </div>
      </div>
    </main>
  );
};
