import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

type FeatureCardData = {
  title: string;
  subtitle: string;
  iconSrc: string;
  iconAlt: string;
  iconClassName: string;
  extraIconSrc?: string;
  extraIconAlt?: string;
  extraIconClassName?: string;
};

type PhoneCardData = {
  title: string;
  brand: string;
  screenshotSrc: string;
  screenshotAlt: string;
  screenshotClassName: string;
  whitePanelClassName: string;
  featureSectionClassName: string;
  featuresGridClassName: string;
  ctaClassName: string;
  homeIndicatorClassName: string;
  notchClassName: string;
  features: FeatureCardData[];
};

const standaloneFeatureCards: FeatureCardData[] = [
  {
    title: "Micro Polish",
    subtitle: "Scratch Removal",
    iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/layer-x0020-1-1.png",
    iconAlt: "Layer",
    iconClassName: "absolute left-0 top-[calc(50.00%_-_41px)] h-12 w-[36.21%]",
  },
  {
    title: "Matte Sponge",
    subtitle: "Matte Sides",
    iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1.svg",
    iconAlt: "Brush",
    iconClassName:
      "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
  },
  {
    title: "Watch Spray",
    subtitle: "Clean The Dirt",
    iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/spray-1-1.svg",
    iconAlt: "Spray",
    iconClassName: "absolute left-[11px] top-2 h-[30px] w-[41px]",
  },
  {
    title: "Leather Spray",
    subtitle: "Leather Strips",
    iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/spray-1.svg",
    iconAlt: "Spray",
    iconClassName: "absolute left-[11px] top-[9px] h-[30px] w-[41px]",
    extraIconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/group.png",
    extraIconAlt: "Group",
    extraIconClassName:
      "absolute left-[35.96%] top-[calc(50.00%_-_37px)] h-[39px] w-[29.57%]",
  },
];

const phoneCards: PhoneCardData[] = [
  {
    title: "Land-dweller",
    brand: "Rolex",
    screenshotSrc:
      "https://c.animaapp.com/mq88ylzizBHTfB/img/screenshot-2025-05-29-at-13-32-08-2-3.png",
    screenshotAlt: "Screenshot",
    screenshotClassName:
      "absolute left-[calc(50.00%_-_8px)] top-[27px] h-[284px] w-[172px] object-cover",
    whitePanelClassName:
      "absolute left-0 top-[151px] h-[274px] w-[375px] rounded-[40px_40px_0px_0px] bg-white",
    featureSectionClassName: "absolute left-[42px] top-[170px]",
    featuresGridClassName:
      "absolute left-[42px] top-[206px] grid grid-cols-1 gap-y-3",
    ctaClassName:
      "absolute left-[calc(50.00%_-_120px)] top-[313px] flex h-[54px] w-[238px] items-center justify-center gap-[15px] rounded-[50px] bg-[#023f3c] px-[54px] py-2.5",
    homeIndicatorClassName:
      "absolute bottom-6 left-[calc(50.00%_-_60px)] h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]",
    notchClassName:
      "absolute left-[148px] top-[13px] h-[5px] w-20 rounded-[100px] bg-[#e4e5ea33]",
    features: [
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
    ],
  },
  {
    title: "Land-dweller",
    brand: "Rolex",
    screenshotSrc:
      "https://c.animaapp.com/mq88ylzizBHTfB/img/screenshot-2025-05-29-at-13-32-08-2-3.png",
    screenshotAlt: "Screenshot",
    screenshotClassName:
      "absolute left-[calc(50.00%_-_4px)] top-[77px] h-[284px] w-[172px] object-cover",
    whitePanelClassName:
      "absolute left-0 top-[116px] h-[375px] w-[375px] rounded-[40px_40px_0px_0px] bg-white",
    featureSectionClassName: "absolute left-[41px] top-[142px]",
    featuresGridClassName:
      "absolute left-[41px] top-[178px] grid grid-cols-1 gap-y-3",
    ctaClassName:
      "absolute left-[calc(50.00%_-_120px)] top-[381px] flex h-[54px] w-[238px] items-center justify-center gap-[15px] rounded-[50px] bg-[#023f3c] px-[54px] py-2.5",
    homeIndicatorClassName:
      "absolute bottom-[22px] left-[calc(50.00%_-_60px)] h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]",
    notchClassName:
      "absolute left-[148px] top-3.5 h-[5px] w-20 rounded-[100px] bg-[#e4e5ea33]",
    features: [
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
    ],
  },
  {
    title: "Land-Dweller",
    brand: "Rolex",
    screenshotSrc:
      "https://c.animaapp.com/mq88ylzizBHTfB/img/screenshot-2025-05-29-at-13-32-08-2-3.png",
    screenshotAlt: "Screenshot",
    screenshotClassName:
      "absolute left-[calc(50.00%_-_6px)] top-[33px] h-[247px] w-[150px] object-cover",
    whitePanelClassName:
      "absolute left-0 top-[129px] h-[362px] w-[375px] rounded-[40px_40px_0px_0px] bg-white",
    featureSectionClassName: "absolute left-11 top-[142px]",
    featuresGridClassName:
      "absolute left-11 top-[178px] grid grid-cols-2 gap-x-6 gap-y-3",
    ctaClassName:
      "absolute left-[calc(50.00%_-_120px)] top-[381px] flex h-[54px] w-[238px] items-center justify-center gap-[15px] rounded-[50px] bg-[#023f3c] px-[54px] py-2.5",
    homeIndicatorClassName:
      "absolute bottom-[22px] left-[calc(50.00%_-_60px)] h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]",
    notchClassName:
      "absolute left-[148px] top-[13px] h-[5px] w-20 rounded-[100px] bg-[#e4e5ea33]",
    features: [
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/layer-x0020-1.png",
        iconAlt: "Layer",
        iconClassName:
          "absolute left-0 top-[calc(50.00%_-_41px)] h-12 w-[36.21%]",
      },
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/spray-1-1.svg",
        iconAlt: "Spray",
        iconClassName: "absolute left-[11px] top-2 h-[30px] w-[41px]",
      },
    ],
  },
  {
    title: "Land-dweller",
    brand: "Rolex",
    screenshotSrc:
      "https://c.animaapp.com/mq88ylzizBHTfB/img/screenshot-2025-05-29-at-13-32-08-2-3.png",
    screenshotAlt: "Screenshot",
    screenshotClassName:
      "absolute left-[50.00%] top-[33px] h-56 w-[137px] object-cover",
    whitePanelClassName:
      "absolute left-0 top-[150px] h-[352px] w-[375px] rounded-[40px_40px_0px_0px] bg-white",
    featureSectionClassName: "absolute left-11 top-[163px]",
    featuresGridClassName:
      "absolute left-11 top-[199px] grid grid-cols-2 gap-x-6 gap-y-3",
    ctaClassName:
      "absolute left-[calc(50.00%_-_120px)] top-[402px] flex h-[54px] w-[238px] items-center justify-center gap-[15px] rounded-[50px] bg-[#023f3c] px-[54px] py-2.5",
    homeIndicatorClassName:
      "absolute bottom-3 left-[calc(50.00%_-_60px)] h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]",
    notchClassName:
      "absolute left-[148px] top-[13px] h-[5px] w-20 rounded-[100px] bg-[#e4e5ea33]",
    features: [
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
      {
        title: "Micro Polish",
        subtitle: "Scratch Removal",
        iconSrc: "https://c.animaapp.com/mq88ylzizBHTfB/img/brush-1-1.svg",
        iconAlt: "Brush",
        iconClassName:
          "absolute left-[calc(50.00%_-_55px)] top-[calc(50.00%_-_36px)] h-[37px] w-[37px]",
      },
    ],
  },
];

const FeatureCard = ({
  title,
  subtitle,
  iconSrc,
  iconAlt,
  iconClassName,
  extraIconSrc,
  extraIconAlt,
  extraIconClassName,
}: FeatureCardData) => {
  return (
    <Card className="w-[130px] rounded-2xl border border-solid border-[#e7e7e7] bg-white p-0 shadow-none">
      <CardContent className="relative h-[85px] p-0">
        <img className={iconClassName} alt={iconAlt} src={iconSrc} />
        {extraIconSrc ? (
          <img
            className={extraIconClassName}
            alt={extraIconAlt}
            src={extraIconSrc}
          />
        ) : null}
        <p className="absolute left-[10px] top-[42px] w-[110px] [font-family:'Roboto',Helvetica] text-xs font-normal tracking-[0] leading-4 text-black">
          <span className="font-semibold">
            {title}
            <br />
          </span>
          <span className="font-light">{subtitle}</span>
        </p>
      </CardContent>
    </Card>
  );
};

const PhoneDesignCard = ({
  title,
  brand,
  screenshotSrc,
  screenshotAlt,
  screenshotClassName,
  whitePanelClassName,
  featureSectionClassName,
  featuresGridClassName,
  ctaClassName,
  homeIndicatorClassName,
  notchClassName,
  features,
}: PhoneCardData) => {
  return (
    <Card className="relative h-[502px] w-[375px] rounded-[40px_40px_0px_0px] border-0 bg-[#023f3c] p-0 shadow-none">
      <CardContent className="relative h-full p-0">
        <div className={notchClassName} />
        <header>
          <h2 className="absolute left-[41px] top-[31px] [font-family:'Oswald',Helvetica] text-[28px] font-light leading-[normal] tracking-[0] text-[#e6e6e6]">
            {title}
          </h2>
          <p className="absolute left-[41px] top-[75px] [font-family:'Roboto',Helvetica] text-base font-light leading-[normal] tracking-[0] text-[#e6e6e6]">
            {brand}
          </p>
        </header>
        <img
          className={screenshotClassName}
          alt={screenshotAlt}
          src={screenshotSrc}
        />
        <section
          className={whitePanelClassName}
          aria-label="Features section"
        />
        <h3
          className={`${featureSectionClassName} [font-family:'Oswald',Helvetica] text-[22px] font-normal leading-[26.4px] tracking-[0] text-[#292d32]`}
        >
          Features
        </h3>
        <div className={featuresGridClassName}>
          {features.map((feature, index) => (
            <FeatureCard
              key={`${feature.title}-${feature.subtitle}-${index}`}
              {...feature}
            />
          ))}
        </div>
        <Button
          type="button"
          className={`${ctaClassName} h-auto border-0 shadow-none hover:bg-[#023f3c]`}
        >
          <img
            className="ml-[-10.00px] h-[17px] w-[17px]"
            alt="Play button"
            src="https://c.animaapp.com/mq88ylzizBHTfB/img/play-button-1.svg"
          />
          <span className="mr-[-10.00px] [font-family:'Roboto',Helvetica] text-base font-bold leading-6 tracking-[1.00px] text-white">
            Watch Tutorial
          </span>
        </Button>
        <div className={homeIndicatorClassName} />
      </CardContent>
    </Card>
  );
};

export const DesignSystem = (): JSX.Element => {
  return (
    <main
      className="flex min-h-screen w-full flex-col gap-10 bg-white px-6 py-10"
      data-model-id="308:445-frame"
    >
      <section className="space-y-2">
        <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-light tracking-[0] text-[#292d32]">
          Design System
        </h1>
        <p className="[font-family:'Roboto',Helvetica] text-sm font-light tracking-[0] text-[#292d32]">
          The image shows four mobile UI variations for a Rolex Land-dweller
          cleaning tutorial screen, plus four standalone feature cards used in
          those layouts.
        </p>
      </section>
      <section className="grid grid-cols-1 gap-8 xl:grid-cols-4">
        {phoneCards.map((card, index) => (
          <PhoneDesignCard key={`${card.title}-${index}`} {...card} />
        ))}
      </section>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {standaloneFeatureCards.map((feature, index) => (
          <FeatureCard key={`${feature.title}-${index}`} {...feature} />
        ))}
      </section>
    </main>
  );
};
