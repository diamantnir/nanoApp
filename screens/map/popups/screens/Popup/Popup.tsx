import { Card, CardContent } from "../../components/ui/card";
import { ActivityTimeToggleSection } from "./sections/ActivityTimeToggleSection";
import { ApplyFiltersSection } from "./sections/ApplyFiltersSection/ApplyFiltersSection";
import { EnvironmentSelectorSection } from "./sections/EnvironmentSelectorSection";
import { FilterHeaderSection } from "./sections/FilterHeaderSection";
import { IncidentVolumeSliderSection } from "./sections/IncidentVolumeSliderSection";
import { LocationSelectorSection } from "./sections/LocationSelectorSection";
import { RiskLevelSliderSection } from "./sections/RiskLevelSliderSection";

const sections = [
  { key: "location-selector", component: <LocationSelectorSection /> },
  { key: "environment-selector", component: <EnvironmentSelectorSection /> },
  { key: "risk-level-slider", component: <RiskLevelSliderSection /> },
  { key: "activity-time-toggle", component: <ActivityTimeToggleSection /> },
  { key: "incident-volume-slider", component: <IncidentVolumeSliderSection /> },
];

export const Popup = (): JSX.Element => {
  return (
    <main
      className="flex w-full justify-center bg-transparent p-0"
      data-model-id="50:261"
    >
      <Card className="w-full max-w-[336px] overflow-hidden rounded-[34px] border border-solid border-[#ffffff10] bg-[linear-gradient(180deg,rgba(30,30,30,1)_0%,rgba(26,26,26,1)_20%,rgba(26,26,26,1)_40%,rgba(29,29,29,1)_60%,rgba(24,24,24,1)_80%,rgba(34,34,34,1)_100%)] shadow-[0px_20px_60px_#00000040]">
        <CardContent className="flex flex-col p-0">
          <header className="flex h-12 items-start px-6 pt-4">
            <time className="w-6 [font-family:'Roboto',Helvetica] text-xs font-medium leading-4 tracking-[0] text-[#f5efea]">
              9:41
            </time>
          </header>
          <FilterHeaderSection />
          <section className="flex flex-col overflow-hidden">
            {sections.map((section) => (
              <div key={section.key} className="w-full">
                {section.component}
              </div>
            ))}
          </section>
          <ApplyFiltersSection />
        </CardContent>
      </Card>
    </main>
  );
};
