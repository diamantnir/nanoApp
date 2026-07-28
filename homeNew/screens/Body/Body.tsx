import {
  ChevronRightIcon,
  CircleHelpIcon,
  PlusIcon,
  TrendingUpIcon,
} from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Separator } from "../../components/ui/separator";

const watches = [
  {
    name: "Land-Dweller",
    brand: "Rolex",
    image: "https://c.animaapp.com/mq7w77wm3EQUh5/img/layout.png",
    isAddCard: false,
  },
  {
    name: "Land-Dweller",
    brand: "Rolex",
    image: "https://c.animaapp.com/mq7w77wm3EQUh5/img/layout.png",
    isAddCard: false,
  },
  {
    name: "Add Ne",
    brand: "",
    image: "",
    isAddCard: true,
  },
];

const locations = [
  {
    score: 82,
    city: "Soho, London, United Kingdom",
  },
  {
    score: 77,
    city: "Geneva, Switzerland",
  },
  {
    score: 84,
    city: "Paris, France",
  },
];

export const Body = (): JSX.Element => {
  return (
    <main
      className="min-h-screen w-full bg-[#f4f3f1] px-6 py-[76px]"
      data-model-id="306:2850"
    >
      <section className="mx-auto flex w-full max-w-[393px] flex-col gap-5">
        <Card className="overflow-hidden rounded-[28px] border border-[#d8d5d0] bg-[#f8f7f5] shadow-[0_6px_18px_rgba(0,0,0,0.06)]">
          <CardContent className="p-0">
            <div className="grid grid-cols-[1fr_auto] items-start gap-3 pl-6 pr-3 pt-5">
              <div className="flex flex-col">
                <p className="text-[12px] font-semibold text-[#014d47]">
                  Your Collection Value:
                  <Badge className="ml-2 rounded-full bg-[#dce9df] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1d8e62] hover:bg-[#dce9df]">
                    Protected
                  </Badge>
                </p>
                <div className="mt-3 flex items-end gap-2">
                  <h1 className="text-[54px] font-medium leading-none tracking-[-0.04em] text-[#4e4c4c]">
                    $128,400
                  </h1>
                  <CircleHelpIcon className="mb-2 h-4 w-4 text-[#9d9b97]" />
                </div>
                <Separator className="mt-4 w-full bg-[#d8d5d0]" />
                <div className="mt-3 flex items-center gap-3 pb-4">
                  <span className="h-2 w-2 rounded-full bg-[#23a55a]" />
                  <p className="text-[16px] font-medium text-[#4e4c4c]">
                    Live Protection Active
                  </p>
                </div>
              </div>
              <div className="flex h-full items-start justify-end">
                <img
                  className="h-[182px] w-[118px] object-cover object-center"
                  alt="Layout"
                  src="https://c.animaapp.com/mq7w77wm3EQUh5/img/layout.png"
                />
              </div>
            </div>
          </CardContent>
        </Card>
        <section className="flex flex-col gap-6">
          <header className="flex items-center justify-between">
            <h2 className="[font-family:'Oswald',Helvetica] text-[22px] font-normal leading-[30px] text-[#023F3C]">
              My Watch Collection
            </h2>
            <Button
              variant="ghost"
              className="h-auto gap-1 p-0 text-[16px] font-semibold text-[#014d47] hover:bg-transparent hover:text-[#014d47]"
            >
              View all
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </header>
          <div className="grid grid-cols-3 gap-4">
            {watches.map((watch, index) =>
              watch.isAddCard ? (
                <Card
                  key={`watch-${index}`}
                  className="rounded-[18px] border border-[#d8d5d0] bg-[#f8f7f5] shadow-[0_4px_10px_rgba(0,0,0,0.04)]"
                >
                  <CardContent className="flex aspect-[0.88] flex-col items-center justify-center gap-4 p-4">
                    <PlusIcon
                      className="h-12 w-12 text-[#014d47]"
                      strokeWidth={1.75}
                    />
                    <span className="text-center text-[16px] font-medium text-[#014d47]">
                      {watch.name}
                    </span>
                  </CardContent>
                </Card>
              ) : (
                <Card
                  key={`watch-${index}`}
                  className="rounded-[18px] border border-[#d8d5d0] bg-[#f8f7f5] shadow-[0_4px_10px_rgba(0,0,0,0.04)]"
                >
                  <CardContent className="flex aspect-[0.88] flex-col items-center px-3 pb-3 pt-2">
                    <img
                      className="h-[84px] w-[58px] object-cover object-center"
                      alt={watch.name}
                      src={watch.image}
                    />
                    <div className="mt-2 flex flex-col items-center">
                      <h3 className="text-center text-[14px] font-semibold leading-tight text-[#014d47]">
                        {watch.name}
                      </h3>
                      <p className="mt-1 text-[13px] leading-none text-[#5d5b58]">
                        {watch.brand}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ),
            )}
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="[font-family:'Oswald',Helvetica] text-[22px] font-normal leading-[30px] text-[#023F3C]">
              High Risk Locations
            </h2>
            <Button
              variant="ghost"
              className="h-auto gap-1 p-0 text-[16px] font-semibold text-[#014d47] hover:bg-transparent hover:text-[#014d47]"
            >
              Explore Map
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </header>
          <div className="flex flex-col gap-4">
            {locations.map((location, index) => (
              <Card
                key={`location-${index}`}
                className="rounded-[22px] border border-[#d8d5d0] bg-[#f8f7f5] shadow-[0_4px_10px_rgba(0,0,0,0.04)]"
              >
                <CardContent className="flex items-center gap-4 px-4 py-4">
                  <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border-[3px] border-[#ff4e4e] text-[16px] font-bold text-[#1f1f1f]">
                    {location.score}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[16px] font-semibold text-[#242424]">
                      {location.city}
                    </h3>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge className="h-auto rounded-md bg-[#fde2e2] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#ff4e4e] hover:bg-[#fde2e2]">
                        High Risk
                      </Badge>
                      <span className="flex items-center gap-1 text-[14px] text-[#7a7a7a]">
                        <TrendingUpIcon className="h-3.5 w-3.5" />
                        Rising
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-auto w-auto p-0 text-[#5f5f5f] hover:bg-transparent hover:text-[#242424]"
                    aria-label={`View details for ${location.city}`}
                  >
                    <ChevronRightIcon className="h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
};
