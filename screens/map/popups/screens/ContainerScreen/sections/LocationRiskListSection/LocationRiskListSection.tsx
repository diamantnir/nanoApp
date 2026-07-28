import { useMemo, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../../components/ui/toggle-group";

type RiskFilter = "High Risk" | "Medium Risk" | "Low Risk";

type LocationItem = {
  score: string;
  name: string;
  risk: RiskFilter;
  trend: "Rising" | "Stable" | "Declining";
  scoreBorderClass: string;
  riskBadgeClass: string;
  riskTextClass: string;
  riskBorderClass: string;
  showsTrendIcon: boolean;
};

const filters: RiskFilter[] = ["High Risk", "Medium Risk", "Low Risk"];

const locations: LocationItem[] = [
  {
    score: "82",
    name: "Soho, London, UK",
    risk: "High Risk",
    trend: "Rising",
    scoreBorderClass: "border-red-500",
    riskBadgeClass: "bg-[#ef44441a]",
    riskTextClass: "text-red-500",
    riskBorderClass: "border-[#ef444433]",
    showsTrendIcon: true,
  },
  {
    score: "65",
    name: "Chelsea, London, UK",
    risk: "Medium Risk",
    trend: "Rising",
    scoreBorderClass: "border-[#ba9156]",
    riskBadgeClass: "bg-[#ba91561a]",
    riskTextClass: "text-[#ba9156]",
    riskBorderClass: "border-[#ba915633]",
    showsTrendIcon: true,
  },
  {
    score: "88",
    name: "Fitzrovia, London, UK",
    risk: "High Risk",
    trend: "Stable",
    scoreBorderClass: "border-red-500",
    riskBadgeClass: "bg-[#ef44441a]",
    riskTextClass: "text-red-500",
    riskBorderClass: "border-[#ef444433]",
    showsTrendIcon: false,
  },
  {
    score: "44",
    name: "Shoreditch, London, UK",
    risk: "Low Risk",
    trend: "Declining",
    scoreBorderClass: "border-white",
    riskBadgeClass: "bg-[#ffffff1a]",
    riskTextClass: "text-white",
    riskBorderClass: "border-white/30",
    showsTrendIcon: false,
  },
  {
    score: "27",
    name: "Westminster, London, UK",
    risk: "Low Risk",
    trend: "Declining",
    scoreBorderClass: "border-white",
    riskBadgeClass: "bg-[#ffffff1a]",
    riskTextClass: "text-white",
    riskBorderClass: "border-white/30",
    showsTrendIcon: false,
  },
];

export const LocationRiskListSection = (): JSX.Element => {
  const [selectedRisk, setSelectedRisk] = useState<RiskFilter>("Low Risk");

  const visibleLocations = useMemo(
    () => locations.filter((location) => location.risk === selectedRisk),
    [selectedRisk],
  );

  return (
    <section className="relative w-full px-4">
      <div className="flex w-full flex-col gap-4">
        <header className="flex items-center justify-between">
          <h2 className="[font-family:'Oswald',Helvetica] text-xl font-medium leading-[27px] tracking-[-0.44px] text-white">
            Locations Near You
          </h2>
          <Button
            type="button"
            variant="ghost"
            className="h-auto gap-2 px-0 py-0 text-[#ba9156] hover:bg-transparent hover:text-[#ba9156]"
          >
            <img
              className="h-4 w-4"
              alt="Filter"
              src="https://c.animaapp.com/mq7ynfdpU1N319/img/button-3.svg"
            />
            <span className="[font-family:'Roboto',Helvetica] text-[15px] font-medium leading-[19.5px] tracking-[-0.08px]">
              Filter
            </span>
          </Button>
        </header>
        <div className="flex flex-col gap-3">
          <ToggleGroup
            type="single"
            value={selectedRisk}
            onValueChange={(value) => {
              if (value) setSelectedRisk(value as RiskFilter);
            }}
            className="grid w-full grid-cols-3 gap-2"
          >
            {filters.map((filter) => {
              const isActive = selectedRisk === filter;
              const borderClass =
                filter === "High Risk"
                  ? "border-[#ef44444c]"
                  : filter === "Medium Risk"
                    ? "border-[#ba91564c]"
                    : "border-[#ffffff4c]";

              return (
                <ToggleGroupItem
                  key={filter}
                  value={filter}
                  aria-label={filter}
                  className={`h-auto rounded-full border bg-[#ffffff0d] px-3 py-[7px] data-[state=on]:bg-[#ffffff0d] ${borderClass} ${
                    isActive ? "text-white" : "text-neutral-300"
                  }`}
                >
                  <span className="[font-family:'Roboto',Helvetica] text-sm font-normal leading-[19.5px] tracking-[-0.08px]">
                    {filter}
                  </span>
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>
          <div className="flex flex-col gap-3">
            {visibleLocations.map((location) => (
              <Card
                key={`${location.name}-${location.score}`}
                className="relative overflow-hidden rounded-full border-[1.19px] border-[#ffffff1a] bg-[#ffffff0d] shadow-none"
              >
                <div className="absolute -left-[15px] -top-7 h-24 w-24 rounded-full bg-[#c6a477] opacity-20 blur-[60px]" />
                <CardContent className="relative flex items-center gap-3 px-[15px] py-2">
                  <div
                    className={`flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border-2 ${location.scoreBorderClass}`}
                  >
                    <span className="[font-family:'Oswald',Helvetica] text-xl font-semibold leading-9 text-white">
                      {location.score}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="[font-family:'Roboto',Helvetica] truncate text-sm font-medium leading-5 text-white">
                      {location.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-2.5">
                      <div
                        className={`rounded border px-[9px] py-[2px] ${location.riskBadgeClass} ${location.riskBorderClass}`}
                      >
                        <span
                          className={`[font-family:'Roboto',Helvetica] text-[10px] font-bold leading-[15px] tracking-[0.50px] ${location.riskTextClass}`}
                        ></span>
                      </div>
                      <div className="flex items-center gap-[5px]">
                        {location.showsTrendIcon ? (
                          <img
                            className="h-3.5 w-3.5"
                            alt="Trend"
                            src="https://c.animaapp.com/mq7ynfdpU1N319/img/icon-1.svg"
                          />
                        ) : null}
                        <span className="[font-family:'Roboto',Helvetica] text-xs font-medium leading-[18px] text-[#a1a1a1]">
                          {location.trend}
                        </span>
                      </div>
                    </div>
                  </div>
                  <img
                    className="h-[42px] w-[18px] shrink-0"
                    alt="Container"
                    src="https://c.animaapp.com/mq7ynfdpU1N319/img/container.svg"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
