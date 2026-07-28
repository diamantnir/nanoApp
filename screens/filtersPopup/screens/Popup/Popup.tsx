import { Card, CardContent } from "../../components/ui/card";
import { ActivityTimeToggleSection } from "./sections/ActivityTimeToggleSection";
import { ApplyFiltersButtonSection } from "./sections/ApplyFiltersButtonSection";
import { EnvironmentTagListSection } from "./sections/EnvironmentTagListSection";
import { FilterHeaderSection } from "./sections/FilterHeaderSection";
import { IncidentVolumeSliderSection } from "./sections/IncidentVolumeSliderSection";
import { LocationDropdownSection } from "./sections/LocationDropdownSection";
import { RiskLevelSliderSection } from "./sections/RiskLevelSliderSection";

export const Popup = (): JSX.Element => {
  const sections = [
    { key: "location", component: <LocationDropdownSection /> },
    { key: "environment", component: <EnvironmentTagListSection /> },
    { key: "risk", component: <RiskLevelSliderSection /> },
    { key: "activity", component: <ActivityTimeToggleSection /> },
    { key: "incident", component: <IncidentVolumeSliderSection /> },
  ];

  return (
    <main className="flex w-full justify-center bg-transparent p-0">
      <Card
        className="relative w-full max-w-[336px] overflow-hidden rounded-[32px] border border-solid border-[#ffffff10] bg-[linear-gradient(180deg,rgba(30,30,30,1)_0%,rgba(26,26,26,1)_20%,rgba(26,26,26,1)_40%,rgba(29,29,29,1)_60%,rgba(24,24,24,1)_80%,rgba(34,34,34,1)_100%)] shadow-[0px_20px_60px_rgba(0,0,0,0.35)]"
        data-model-id="50:261"
      >
        <CardContent className="flex min-h-[838px] flex-col p-0">
          <header className="relative">
            <div className="pointer-events-none absolute left-px top-px z-10 flex h-12 w-[336px]">
              <div className="ml-6 mt-4 flex w-[23.64px]">
                <div className="h-4 w-6 [font-family:'Roboto',Helvetica] text-xs font-medium leading-4 tracking-[0] text-[#f5efea] whitespace-nowrap">
                  9:41
                </div>
              </div>
            </div>
            <FilterHeaderSection />
          </header>
          <section className="flex flex-1 flex-col">
            {sections.map((section) => (
              <div key={section.key} className="w-full">
                {section.component}
              </div>
            ))}
          </section>
          <footer className="w-full px-6 pb-6 pt-[17px]">
            <div className="w-full">
              <ApplyFiltersButtonSection />
            </div>
          </footer>
        </CardContent>
      </Card>
    </main>
  );
};
