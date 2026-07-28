import { ChevronRightIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { ActivityTimeToggleSection } from "../Popup/sections/ActivityTimeToggleSection";
import { ApplyFiltersSection } from "../Popup/sections/ApplyFiltersSection/ApplyFiltersSection";
import { EnvironmentSelectorSection } from "../Popup/sections/EnvironmentSelectorSection";
import { FilterHeaderSection } from "../Popup/sections/FilterHeaderSection";
import { IncidentVolumeSliderSection } from "../Popup/sections/IncidentVolumeSliderSection";
import { LocationSelectorSection } from "../Popup/sections/LocationSelectorSection";
import { RiskLevelSliderSection } from "../Popup/sections/RiskLevelSliderSection";
import { LocationRiskListSection } from "./sections/LocationRiskListSection";
import { RiskListHeaderSection } from "./sections/RiskListHeaderSection";

export const ContainerScreen = (): JSX.Element => {
  const hiddenSections = [
    { key: "filter-header", component: <FilterHeaderSection /> },
    { key: "apply-filters", component: <ApplyFiltersSection /> },
    { key: "incident-volume", component: <IncidentVolumeSliderSection /> },
    { key: "environment-selector", component: <EnvironmentSelectorSection /> },
    { key: "activity-time", component: <ActivityTimeToggleSection /> },
    { key: "location-selector", component: <LocationSelectorSection /> },
    { key: "risk-level", component: <RiskLevelSliderSection /> },
  ];

  return (
    <main
      className="mx-auto flex w-full max-w-[393px] flex-col bg-[#f3f3f3]"
      data-model-id="257:206"
    >
      <header className="sticky top-0 z-10 flex justify-center bg-[#f3f3f3] px-5 pt-5">
        <div className="h-1.5 w-12 rounded-full bg-[#ffffff33]" />
      </header>
      <section className="flex flex-col gap-4 px-4 pb-6 pt-3">
        <Card className="overflow-hidden rounded-none border border-[#d84b4b] bg-[#9a9a9a] shadow-none">
          <CardContent className="p-0">
            <RiskListHeaderSection />
          </CardContent>
        </Card>
        <Card className="overflow-hidden rounded-none border border-[#d84b4b] bg-[#9a9a9a] shadow-none">
          <CardContent className="p-0">
            <LocationRiskListSection />
          </CardContent>
        </Card>
        <div className="sr-only" aria-hidden="true">
          {hiddenSections.map((section) => (
            <div key={section.key}>{section.component}</div>
          ))}
        </div>
      </section>
      <footer className="mt-2 px-4 pb-4">
        <div className="rounded-[28px] bg-white/70 px-3 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              className="h-auto w-12 min-w-12 rounded-full bg-[#f6f5f2] p-0 text-[#e8e5dc] hover:bg-[#f0eee8] hover:text-[#d7d2c5]"
              aria-label="Previous"
            >
              <img
                className="h-6 w-6 opacity-60"
                alt="Button"
                src="https://c.animaapp.com/mq7ynfdpU1N319/img/button-2.svg"
              />
            </Button>
            <div className="flex-1 text-center text-[16px] font-medium text-[#8d8b86]">
              Declining
            </div>
            <Button
              type="button"
              variant="ghost"
              className="h-auto rounded-full p-2 text-[#6f6c66] hover:bg-[#f5f5f5]"
              aria-label="Next"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </footer>
    </main>
  );
};
