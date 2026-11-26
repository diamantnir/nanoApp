import { ArrowLeftIcon, MapPinIcon, SearchIcon, XIcon } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../../components/ui/toggle-group";

const areaTypes = [
  { value: "lower", label: "Lower risk" },
  { value: "average", label: "Average" },
  { value: "higher", label: "Higher risk" },
];

export const ResidenceLocationSection = (): JSX.Element => {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [areaType, setAreaType] = useState("higher");

  const handleClearSearch = () => {
    if (searchInputRef.current) {
      searchInputRef.current.value = "";
      searchInputRef.current.focus();
    }
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <main className="flex w-full items-start justify-center">
      <Card className="w-full max-w-[375px] overflow-hidden rounded-[30.53px] border-[0.95px] border-solid border-[#141a191f] bg-white">
        <CardContent className="flex min-h-[812.98px] flex-col items-start gap-[17.18px] px-[19.08px] pb-[45.8px] pt-[55.34px]">
          <header className="flex w-full items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              onClick={handleBack}
              className="h-auto gap-[5.73px] p-0 text-[#626b68] hover:bg-transparent hover:text-[#626b68]"
              aria-label="Go back"
            >
              <ArrowLeftIcon
                className="h-[15.27px] w-[15.27px]"
                strokeWidth={1.5}
              />
              <span className="[font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-[normal]">
                Back
              </span>
            </Button>
            <span className="[font-family:'Roboto',Helvetica] whitespace-nowrap text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#626b68]">
              QUESTION 2 OF 5
            </span>
          </header>
          <div
            className="flex h-[3.82px] w-full items-start overflow-hidden rounded-[1.91px] bg-[#141a191a]"
            aria-label="Progress: question 2 of 5"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={2}
          >
            <div className="h-[3.82px] w-[111.64px] rounded-[1.91px] bg-[#004842]" />
          </div>
          <section className="flex w-full flex-col items-start gap-[5.73px]">
            <p className="w-full [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#004842]">
              WHERE YOU LIVE
            </p>
            <h1 className="w-full [font-family:'Oswald',Helvetica] text-[28.6px] font-light leading-[33.8px] text-[#004842]">
              Where do you live?
            </h1>
            <p className="w-full [font-family:'Roboto',Helvetica] text-[13.4px] font-light leading-[19.4px] text-[#626b68]">
              Local theft risk is one of the biggest factors in your premium. A
              ZIP code or city is enough, we never need your street address.
            </p>
          </section>
          <div className="flex h-[45.8px] w-full items-center gap-[9.54px] rounded-[953.24px] bg-[#f5f6f4] px-[15.27px]">
            <SearchIcon
              className="h-[17.18px] w-[17.18px] shrink-0 text-[#626b68]"
              strokeWidth={1.5}
            />
            <Input
              ref={searchInputRef}
              defaultValue="Miami, FL 33131"
              aria-label="SearchIcon location"
              className="h-auto flex-1 border-0 bg-transparent p-0 [font-family:'Roboto',Helvetica] text-[13.4px] font-normal text-[#141a19] shadow-none focus-visible:ring-0"
            />
            <Button
              type="button"
              variant="ghost"
              onClick={handleClearSearch}
              className="h-auto shrink-0 p-0 text-[#626b68] hover:bg-transparent hover:text-[#141a19]"
              aria-label="Clear location"
            >
              <XIcon className="h-[15.27px] w-[15.27px]" strokeWidth={1.5} />
            </Button>
          </div>
          <section className="flex w-full items-center gap-[11.45px] overflow-hidden rounded-[17.18px] bg-[#00484214] px-[15.27px] py-[13.36px]">
            <MapPinIcon
              className="h-[19.08px] w-[19.08px] shrink-0 text-[#004842]"
              strokeWidth={1.5}
            />
            <div className="flex min-w-0 flex-1 flex-col items-start gap-[1.91px]">
              <p className="w-full [font-family:'Roboto',Helvetica] text-[14.3px] font-normal leading-[normal] text-[#141a19]">
                Miami, FL 33131
              </p>
              <p className="w-full [font-family:'Roboto',Helvetica] text-[11.5px] font-light leading-[normal] text-[#626b68]">
                Based on your ZIP code
              </p>
            </div>
            <span className="shrink-0 rounded-[953.24px] bg-[#9b3b221a] px-[8.59px] py-[3.82px] [font-family:'Roboto',Helvetica] text-[9.5px] font-medium leading-[normal] tracking-[0.95px] text-[#9b3b22]">
              HIGHER-RISK AREA
            </span>
          </section>
          <section className="flex w-full flex-col items-start gap-[9.54px]">
            <button
              type="button"
              className="h-auto w-fit bg-transparent p-0 [font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-[normal] text-[#004842] underline"
            >
              Not right? Choose your area type
            </button>
            <ToggleGroup
              type="single"
              value={areaType}
              onValueChange={(value) => {
                if (value) setAreaType(value);
              }}
              aria-label="Area risk type"
              className="w-full justify-stretch gap-0 rounded-[953.24px] bg-[#f5f6f4] p-[3.82px]"
            >
              {areaTypes.map((area) => (
                <ToggleGroupItem
                  key={area.value}
                  value={area.value}
                  className="h-[34.35px] flex-1 rounded-[953.24px] border-0 px-0 [font-family:'Roboto',Helvetica] text-[12.4px] font-light leading-[normal] text-[#626b68] shadow-none hover:bg-transparent hover:text-[#626b68] data-[state=on]:bg-white data-[state=on]:font-normal data-[state=on]:text-[#141a19] data-[state=on]:shadow-[0px_0.95px_2.86px_#0000000f]"
                >
                  {area.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </section>
          <button
            type="button"
            className="h-auto w-fit bg-transparent p-0 [font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-[normal] text-[#004842] underline"
          >
            I live outside the US
          </button>
          <p className="w-full [font-family:'Roboto',Helvetica] text-[9.5px] font-light leading-[14.3px] text-[#626b68]">
            Location suggestions from Photon, map data © OpenStreetMap
            contributors. What you type is only used for suggestions and is not
            stored by Nano Clear.
          </p>
          <Button
            type="button"
            className="h-[49.62px] w-full rounded-[953.24px] bg-[#003935] p-0 [font-family:'Roboto',Helvetica] text-[14.3px] font-normal text-white hover:bg-[#003935]/90"
          >
            Continue
          </Button>
        </CardContent>
      </Card>
    </main>
  );
};
