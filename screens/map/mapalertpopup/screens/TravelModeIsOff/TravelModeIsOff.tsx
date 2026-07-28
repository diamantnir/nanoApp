import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const travelModeContent = {
  title: "Travel Mode is On",
  description:
    "Active monitoring enabled. Risk zone alerts will appear as you move.",
  image: {
    alt: "Map screen",
    src: "https://c.animaapp.com/mrc9kii3xVqKab/img/mapscreen.svg",
  },
  closeButton: {
    alt: "Button",
    src: "https://c.animaapp.com/mrc9kii3xVqKab/img/button.svg",
  },
};

export const TravelModeIsOff = (): JSX.Element => {
  return (
    <section
      className="w-full min-w-[336px] bg-[#000000cc]"
      data-model-id="158:1840"
      aria-label="Travel mode status"
    >
      <Card className="w-full rounded-[20px] border-0 bg-[#333333] shadow-none">
        <CardContent className="relative flex min-h-[250px] flex-col items-center px-6 pb-10 pt-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-auto absolute right-3 top-3 w-auto rounded-full p-0 hover:bg-transparent"
            aria-label="Close"
          >
            <img
              className="h-14 w-14"
              alt={travelModeContent.closeButton.alt}
              src={travelModeContent.closeButton.src}
            />
          </Button>
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <img
              className="h-16 w-16"
              alt={travelModeContent.image.alt}
              src={travelModeContent.image.src}
            />
            <h1 className="mt-[14px] [font-family:'Oswald',Helvetica] text-[22px] font-medium leading-7 tracking-[0] text-white">
              {travelModeContent.title}
            </h1>
            <p className="mt-3 max-w-[272px] [font-family:'Roboto',Helvetica] text-sm font-normal leading-5 tracking-[0] text-white">
              {travelModeContent.description}
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
