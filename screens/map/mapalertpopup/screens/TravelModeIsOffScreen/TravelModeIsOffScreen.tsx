import { Card, CardContent } from "../../components/ui/card";

const content = {
  title: "Travel Mode is Off",
  description:
    "Activate travel mode to monitor your environment and receive risk zone alerts.",
  illustration: {
    alt: "Map screen",
    src: "https://c.animaapp.com/mrc9kii3xVqKab/img/mapscreen.svg",
  },
  closeButton: {
    alt: "Button",
    src: "https://c.animaapp.com/mrc9kii3xVqKab/img/button-1.svg",
  },
};

export const TravelModeIsOffScreen = (): JSX.Element => {
  return (
    <section
      className="relative w-full min-w-[336px] min-h-[250px] bg-[#ffffffcc]"
      data-model-id="48:675"
      aria-label="Travel mode status"
    >
      <Card className="h-full w-full border-0 bg-transparent shadow-none rounded-none">
        <CardContent className="relative flex min-h-[250px] p-0">
          <button
            type="button"
            className="absolute right-2 top-2 h-14 w-14 cursor-pointer rounded-full"
            aria-label="Close"
          >
            <img
              className="h-full w-full"
              alt={content.closeButton.alt}
              src={content.closeButton.src}
            />
          </button>
          <div className="flex min-h-[250px] w-full flex-col items-center justify-center px-8 pb-10 pt-12 text-center">
            <img
              className="h-16 w-16"
              alt={content.illustration.alt}
              src={content.illustration.src}
            />
            <h1 className="mt-[14px] [font-family:'Oswald',Helvetica] text-[22px] font-medium leading-7 tracking-[0] text-[#ba9156]">
              {content.title}
            </h1>
            <p className="mt-3 max-w-[272px] [font-family:'Roboto',Helvetica] text-sm font-normal leading-7 tracking-[0] text-[#717182]">
              {content.description}
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
