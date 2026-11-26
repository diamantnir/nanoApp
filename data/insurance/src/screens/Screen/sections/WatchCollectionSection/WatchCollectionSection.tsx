import { ArrowLeftIcon, SearchIcon, XIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";

type Watch = {
  brand: string;
  model: string;
  reference: string;
  year: string;
  value: string;
  note?: string;
};

const watches: Watch[] = [
  {
    brand: "AUDEMARS PIGUET",
    model: "Royal Oak 15500ST",
    reference: "15500ST.OO.1220ST.01 · Steel",
    year: "2021",
    value: "20,000",
    note: "Estimated market value. Change it to your appraised value if you have one.",
  },
  {
    brand: "ROLEX",
    model: "Submariner Date",
    reference: "126610LN · Steel",
    year: "2021",
    value: "14,850",
  },
  {
    brand: "OMEGA",
    model: "Speedmaster Moonwatch",
    reference: "310.30.42.50.01.001 · Steel",
    year: "2019",
    value: "6,450",
  },
];

const years = ["2019", "2021"];

const imageUrl = "https://c.animaapp.com/iiInNomrKn4YFeca_aRZxg/img/image.svg";
const importedIconUrl =
  "https://c.animaapp.com/iiInNomrKn4YFeca_aRZxg/img/frame-3.svg";

export const WatchCollectionSection = (): JSX.Element => {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState(watches);

  const filteredWatches = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return collection;
    }

    return collection.filter((watch) =>
      [watch.brand, watch.model, watch.reference]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [collection, query]);

  const removeWatch = (index: number) => {
    setCollection((current) =>
      current.filter((_, watchIndex) => watchIndex !== index),
    );
  };

  return (
    <main className="flex w-full justify-center">
      <section className="flex w-full max-w-[375px] flex-col items-start gap-[19.08px]">
        <div className="flex min-h-[812.98px] w-full flex-col items-start gap-[17.18px] overflow-hidden rounded-[30.53px] border-[0.95px] border-solid border-[#141a191f] bg-white px-[19.08px] pb-[45.8px] pt-[55.34px]">
          <header className="flex w-full items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              className="h-auto gap-[5.73px] p-0 text-[#626b68] hover:bg-transparent hover:text-[#626b68]"
              aria-label="Go back"
            >
              <ArrowLeftIcon className="h-[15.27px] w-[15.27px]" />
              <span className="[font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-normal">
                Back
              </span>
            </Button>
            <span className="[font-family:'Roboto',Helvetica] whitespace-nowrap text-[10.5px] font-medium tracking-[1.26px] text-[#626b68]">
              QUESTION 1 OF 5
            </span>
          </header>
          <div
            className="flex h-[3.82px] w-full items-start overflow-hidden rounded-[1.91px] bg-[#141a191a]"
            aria-label="Question progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={1}
          >
            <div className="h-[3.82px] w-[56.3px] rounded-[1.91px] bg-[#004842]" />
          </div>
          <div className="flex w-full flex-col items-start gap-[5.73px]">
            <p className="m-0 [font-family:'Roboto',Helvetica] text-[10.5px] font-medium tracking-[1.26px] text-[#004842]">
              YOUR COLLECTION
            </p>
            <h1 className="m-0 [font-family:'Oswald',Helvetica] text-[28.6px] font-light leading-[33.8px] text-[#004842]">
              Which watches do you own?
            </h1>
            <p className="m-0 [font-family:'Roboto',Helvetica] text-[13.4px] font-light leading-[19.4px] text-[#626b68]">
              SearchIcon by brand, model or reference, then confirm the year it
              was made and its value. Use your appraisal if you have one.
            </p>
          </div>
          <div className="relative w-full">
            <SearchIcon
              className="pointer-events-none absolute left-[15.27px] top-1/2 z-10 h-[17.18px] w-[17.18px] -translate-y-1/2 text-[#626b68]"
              aria-hidden="true"
            />
            <Input
              type="search"
              defaultValue=""
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="SearchIcon brand, model or reference"
              aria-label="SearchIcon watches"
              className="h-[45.8px] w-full rounded-[953.24px] border-0 bg-[#f5f6f4] pl-[42px] pr-[15.27px] [font-family:'Roboto',Helvetica] text-[13.4px] font-light text-[#626b68] shadow-none placeholder:text-[#626b68] focus-visible:ring-1 focus-visible:ring-[#004842]"
            />
          </div>
          <div className="flex w-full items-center gap-[7.63px] overflow-hidden rounded-[13.36px] bg-[#00484214] px-[13.36px] py-[9.54px]">
            <img
              className="h-[15.27px] w-[15.27px]"
              alt=""
              src={importedIconUrl}
            />
            <p className="m-0 flex-1 [font-family:'Roboto',Helvetica] text-[12.4px] font-normal text-[#004842]">
              3 watches imported from My Watches
            </p>
          </div>
          <div className="flex w-full flex-col gap-[11.45px]">
            {filteredWatches.map((watch, index) => (
              <Card
                key={`${watch.brand}-${watch.model}`}
                className="w-full overflow-hidden rounded-[20.99px] border-0 bg-[#f5f6f4] shadow-none"
              >
                <CardContent className="flex flex-col gap-[11.45px] p-[15.27px]">
                  <div className="flex w-full items-center gap-[11.45px]">
                    <img
                      className="h-[45.8px] w-[45.8px] shrink-0"
                      alt=""
                      src={imageUrl}
                    />
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-[1.91px]">
                      <p className="m-0 whitespace-nowrap [font-family:'Roboto',Helvetica] text-[10.5px] font-medium tracking-[1.26px] text-[#626b68]">
                        {watch.brand}
                      </p>
                      <h2 className="m-0 w-full truncate [font-family:'Oswald',Helvetica] text-[17.2px] font-light text-[#004842]">
                        {watch.model}
                      </h2>
                      <p className="m-0 w-full truncate [font-family:'Roboto',Helvetica] text-[10.5px] font-light text-[#626b68]">
                        {watch.reference}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      className="h-auto shrink-0 p-0 text-[#626b68] hover:bg-transparent hover:text-[#004842]"
                      aria-label={`Remove ${watch.brand} ${watch.model}`}
                      onClick={() => removeWatch(index)}
                    >
                      <XIcon className="h-[17.18px] w-[17.18px]" />
                    </Button>
                  </div>
                  <div className="flex w-full items-start gap-[7.63px]">
                    <div className="flex min-w-0 flex-1 flex-col gap-[3.82px]">
                      <label
                        htmlFor={`year-${index}`}
                        className="[font-family:'Roboto',Helvetica] text-[9.5px] font-medium tracking-[0.95px] text-[#626b68]"
                      >
                        YEAR MADE
                      </label>
                      <Select defaultValue={watch.year}>
                        <SelectTrigger
                          id={`year-${index}`}
                          className="h-[38.17px] w-full gap-[5.73px] rounded-[11.45px] border-0 bg-white px-[11.45px] shadow-none focus:ring-1 focus:ring-[#004842]"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map((year) => (
                            <SelectItem key={year} value={year}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-[3.82px]">
                      <label
                        htmlFor={`value-${index}`}
                        className="[font-family:'Roboto',Helvetica] text-[9.5px] font-medium tracking-[0.95px] text-[#626b68]"
                      >
                        VALUE
                      </label>
                      <div className="flex h-[38.17px] items-center gap-[5.73px] rounded-[11.45px] bg-white px-[11.45px]">
                        <span className="[font-family:'Roboto',Helvetica] text-[13.4px] font-medium text-[#004842]">
                          $
                        </span>
                        <Input
                          id={`value-${index}`}
                          type="text"
                          defaultValue={watch.value}
                          aria-label={`${watch.brand} value`}
                          className="h-auto min-w-0 flex-1 border-0 bg-transparent p-0 [font-family:'Roboto',Helvetica] text-[13.4px] font-normal text-[#141a19] shadow-none focus-visible:ring-0"
                        />
                      </div>
                    </div>
                  </div>
                  {watch.note && (
                    <p className="m-0 [font-family:'Roboto',Helvetica] text-[10.5px] font-light text-[#626b68]">
                      {watch.note}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            className="h-auto w-full rounded-[20.99px] border-[0.95px] border-dashed border-[#141a1940] px-[15.27px] py-[15.27px] [font-family:'Roboto',Helvetica] text-[13.4px] font-normal leading-[19.4px] text-[#004842] hover:bg-[#00484208] hover:text-[#004842]"
          >
            Can&apos;t find it? Add a watch manually
          </Button>
          <Button
            type="button"
            className="h-[49.62px] w-full rounded-[953.24px] bg-[#003935] px-0 [font-family:'Roboto',Helvetica] text-[14.3px] font-normal text-white hover:bg-[#004842]"
          >
            Continue
          </Button>
        </div>
      </section>
    </main>
  );
};
