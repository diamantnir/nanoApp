import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const watches = [
  {
    name: "Audemars Piguet Royal Oak",
    details: "2021 · $20,000",
    premium: "$365 – $445",
  },
  {
    name: "Rolex Submariner Date",
    details: "2021 · $14,850",
    premium: "$270 – $330",
  },
  {
    name: "Omega Speedmaster Moonwatch",
    details: "2019 · $6,450",
    premium: "$115 – $145",
  },
];

const priceFactors = [
  "HIGHER-RISK AREA",
  "TRAVEL: A FEW TRIPS A YEAR",
  "WEAR: A FEW TIMES A WEEK",
  "IN A SAFE",
];

const coverageBenefits = [
  "No deductible on any policy",
  "Worldwide coverage, at home and while traveling",
  "Covers loss, theft, damage and disappearance",
  "Licensed in all 50 states and Washington, DC",
];

export const InsuranceEstimateSection = (): JSX.Element => {
  return (
    <main className="flex w-full justify-center">
      <Card className="w-full max-w-[375px] overflow-hidden rounded-[30.53px] border-[0.95px] border-solid border-[#141a191f] bg-white shadow-none">
        <CardContent className="flex min-h-[812.98px] flex-col items-start gap-[17.18px] px-[19.08px] pb-[45.8px] pt-[55.34px]">
          <header className="flex w-full items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              className="h-auto gap-[5.73px] p-0 text-[#626b68] hover:bg-transparent hover:text-[#626b68]"
              onClick={() => window.history.back()}
              aria-label="Go back"
            >
              <img
                className="h-[15.27px] w-[15.27px]"
                src="https://c.animaapp.com/iiInNomrKn4YFeca_aRZxg/img/icon-back-3.svg"
                alt="Icon back"
              />
              <span className="[font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-[normal]">
                Back
              </span>
            </Button>
            <span className="[font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#626b68]">
              YOUR ESTIMATE
            </span>
          </header>
          <div
            className="flex h-[3.82px] w-full items-start overflow-hidden rounded-[1.91px] bg-[#141a191a]"
            aria-label="Estimate progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={100}
          >
            <div className="h-[3.82px] w-full rounded-[1.91px] bg-[#004842]" />
          </div>
          <section className="flex w-full flex-col items-start gap-[5.73px]">
            <p className="mt-[-0.95px] w-full [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#004842]">
              YOUR ESTIMATE
            </p>
            <h1 className="w-full [font-family:'Oswald',Helvetica] text-[26.7px] font-light leading-[31.5px] text-[#004842]">
              Estimated yearly insurance for your collection
            </h1>
          </section>
          <section className="flex w-full flex-col items-center gap-[5.73px] overflow-hidden rounded-[20.99px] bg-[#003935] px-[19.08px] py-[22.9px] text-center">
            <p className="mt-[-0.95px] [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#ffffffb2]">
              ESTIMATED ANNUAL PREMIUM
            </p>
            <div className="flex items-baseline gap-[5.73px]">
              <p className="[font-family:'Oswald',Helvetica] text-[42px] font-light leading-[normal] text-white">
                $750 – $910
              </p>
              <span className="[font-family:'Roboto',Helvetica] text-[13.4px] font-light leading-[normal] text-[#ffffffb2]">
                / year
              </span>
            </div>
            <p className="w-full [font-family:'Roboto',Helvetica] text-[12.4px] font-light leading-[18px] text-[#ffffffd9]">
              About $63 – $76 a month for 3 watches valued at $41,300, an
              estimated 1.81% to 2.21% of value per year.
            </p>
          </section>
          <section className="flex w-full flex-col items-start overflow-hidden rounded-[20.99px] bg-[#f5f6f4] px-[15.27px] py-[3.82px]">
            {watches.map((watch, index) => (
              <div key={watch.name} className="w-full">
                <div className="flex w-full items-center gap-[11.45px] py-[11.45px]">
                  <div className="flex min-w-0 flex-1 flex-col items-start gap-[0.95px]">
                    <p className="w-full truncate [font-family:'Roboto',Helvetica] text-[13.4px] font-normal leading-[normal] text-[#141a19]">
                      {watch.name}
                    </p>
                    <p className="w-full [font-family:'Roboto',Helvetica] text-[11.5px] font-light leading-[normal] text-[#626b68]">
                      {watch.details}
                    </p>
                  </div>
                  <span className="whitespace-nowrap [font-family:'Roboto',Helvetica] text-[13.4px] font-normal leading-[normal] text-[#004842]">
                    {watch.premium}
                  </span>
                </div>
                {index < watches.length - 1 && (
                  <div className="h-px w-full bg-[#141a1914]" />
                )}
              </div>
            ))}
          </section>
          <section className="flex w-full flex-col items-start gap-[7.63px]">
            <h2 className="mt-[-0.95px] whitespace-nowrap [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#626b68]">
              WHAT SHAPED YOUR PRICE
            </h2>
            <div className="flex w-full flex-wrap items-start gap-[5.73px] overflow-hidden">
              {priceFactors.map((factor) => (
                <Badge
                  key={factor}
                  variant="secondary"
                  className="h-auto rounded-[953.24px] bg-[#00484214] px-[8.59px] py-[3.82px] [font-family:'Roboto',Helvetica] text-[9.5px] font-medium leading-[normal] tracking-[0.95px] text-[#004842] hover:bg-[#00484214]"
                >
                  {factor}
                </Badge>
              ))}
            </div>
          </section>
          <section className="flex w-full flex-col items-start gap-[9.54px] overflow-hidden rounded-[20.99px] border-[1.43px] border-solid border-[#004842] p-[19.08px]">
            <h2 className="whitespace-nowrap [font-family:'Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#004842]">
              OUR RECOMMENDATION
            </h2>
            <h3 className="w-full [font-family:'Oswald',Helvetica] text-[21px] font-light leading-[normal] text-[#004842]">
              Get a real quote from BriteCo
            </h3>
            <p className="w-full [font-family:'Roboto',Helvetica] text-[12.4px] font-light leading-[18px] text-[#626b68]">
              BriteCo specializes in jewelry and watch insurance. Your actual
              premium is set by BriteCo after you answer their underwriting
              questions.
            </p>
            <ul className="flex w-full flex-col items-start gap-[7.63px] overflow-hidden">
              {coverageBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex w-full items-center gap-[9.54px] overflow-hidden"
                >
                  <img
                    className="h-[15.27px] w-[15.27px] shrink-0"
                    src="https://c.animaapp.com/iiInNomrKn4YFeca_aRZxg/img/icon-check.svg"
                    alt="Icon check"
                  />
                  <span className="[font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-[normal] text-[#141a19]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              className="h-[49.62px] w-full gap-[7.63px] rounded-[953.24px] bg-[#003935] p-0 [font-family:'Roboto',Helvetica] text-[14.3px] font-normal text-white hover:bg-[#003935]"
            >
              Get my quote from BriteCo
              <img
                className="h-[15.27px] w-[15.27px]"
                src="https://c.animaapp.com/iiInNomrKn4YFeca_aRZxg/img/frame-4.svg"
                alt="Frame"
              />
            </Button>
            <p className="w-full [font-family:'Roboto',Helvetica] text-[10.5px] font-light leading-[15.7px] text-[#626b68]">
              Nano Clear may receive a referral fee from BriteCo when you
              complete an application through this link, at no extra cost to
              you. Nano Clear is not an insurance agency or broker and does not
              sell, solicit or negotiate insurance. All coverage decisions and
              prices come from BriteCo.
            </p>
          </section>
          <Button
            type="button"
            variant="ghost"
            className="h-auto w-full p-0 [font-family:'Roboto',Helvetica] text-[12.4px] font-normal leading-[normal] text-[#004842] underline hover:bg-transparent hover:text-[#004842]"
            onClick={() => window.location.reload()}
          >
            Start over
          </Button>
          <footer className="w-full [font-family:'Roboto',Helvetica] text-[9.5px] font-light leading-[14.3px] text-[#626b68]">
            This is an estimate, not a quote or an offer of insurance. It
            applies BriteCo&apos;s published range of 1% to 2.5% of appraised
            value per year to your answers. Market values are indicative and may
            be out of date. Watch brand and model names are trademarks of their
            owners; Nano Clear is not affiliated with them.
          </footer>
        </CardContent>
      </Card>
    </main>
  );
};
