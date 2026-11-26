import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const steps = [
  {
    number: "1",
    title: "Confirm your watches",
    description: "Year made and value for each piece",
  },
  {
    number: "2",
    title: "Tell us where you live",
    description: "A ZIP code or city is enough",
  },
  {
    number: "3",
    title: "Three quick habit questions",
    description: "Travel, wear and storage",
  },
];

export const InsuranceOverviewSection = (): JSX.Element => {
  return (
    <section className="flex w-full flex-col items-start gap-[19.08px]">
      <Card className="w-full max-w-[375px] min-h-[812.98px] overflow-hidden rounded-[30.53px] border-[0.95px] border-solid border-[#141a191f] bg-white">
        <CardContent className="flex min-h-[812.98px] flex-col items-start gap-[17.18px] px-[19.08px] pb-[45.8px] pt-[55.34px]">
          <header className="flex w-full items-center gap-[11.45px]">
            <div className="flex min-w-0 flex-1 flex-col items-start gap-[3.82px]">
              <p className="mt-[-0.95px] whitespace-nowrap font-['Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#004842]">
                PROTECT YOUR COLLECTION
              </p>
              <h1 className="whitespace-nowrap font-['Oswald',Helvetica] text-[32.4px] font-light leading-[normal] text-[#004842]">
                Insurance
              </h1>
            </div>
            <img
              className="h-[38.17px] w-[38.17px] shrink-0"
              src="https://c.animaapp.com/iiInNomrKn4YFeca_aRZxg/img/icon-box.svg"
              alt="Icon box"
            />
          </header>
          <div className="flex w-full flex-col items-start gap-[7.63px]">
            <h2 className="mt-[-0.95px] self-stretch font-['Oswald',Helvetica] text-[26.7px] font-light leading-[31.5px] text-[#004842]">
              What should insurance for your watches cost?
            </h2>
            <p className="self-stretch font-['Roboto',Helvetica] text-[13.4px] font-light leading-[19.4px] text-[#626b68]">
              Confirm your watches, answer four quick questions and see an
              estimated yearly premium range for your collection.
            </p>
          </div>
          <section
            aria-labelledby="collection-value"
            className="flex w-full flex-col items-start gap-[7.63px] overflow-hidden rounded-[20.99px] bg-[#003935] p-[19.08px]"
          >
            <p className="mt-[-0.95px] whitespace-nowrap font-['Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-white">
              YOUR COLLECTION
            </p>
            <p
              id="collection-value"
              className="font-['Oswald',Helvetica] text-[43.9px] font-light leading-[normal] text-white"
            >
              $41,300
            </p>
            <div className="flex w-full items-center gap-[7.63px] overflow-hidden">
              <span className="inline-flex shrink-0 items-start overflow-hidden rounded-[953.24px] bg-[#ffffff1f] px-[8.59px] py-[3.82px]">
                <span className="mt-[-0.95px] whitespace-nowrap font-['Roboto',Helvetica] text-[9.5px] font-medium leading-[normal] tracking-[0.95px] text-white">
                  3 WATCHES
                </span>
              </span>
              <span className="min-w-0 flex-1 font-['Roboto',Helvetica] text-[12.4px] font-light leading-[normal] text-[#ffffffcc]">
                Imported from My Watches
              </span>
            </div>
          </section>
          <section
            aria-labelledby="how-it-works"
            className="flex w-full flex-col items-start gap-[13.36px] overflow-hidden rounded-[20.99px] bg-[#f5f6f4] p-[15.27px]"
          >
            <h2
              id="how-it-works"
              className="mt-[-0.95px] whitespace-nowrap font-['Roboto',Helvetica] text-[10.5px] font-medium leading-[normal] tracking-[1.26px] text-[#626b68]"
            >
              HOW IT WORKS
            </h2>
            <ol className="flex w-full flex-col items-start gap-[13.36px]">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="flex w-full items-center gap-[11.45px]"
                >
                  <span className="flex h-[30.53px] w-[30.53px] shrink-0 items-center justify-center overflow-hidden rounded-[953.24px] bg-white">
                    <span className="font-['Oswald',Helvetica] text-[15.3px] font-light leading-[normal] text-[#004842]">
                      {step.number}
                    </span>
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col items-start gap-[0.95px]">
                    <span className="self-stretch mt-[-0.95px] font-['Roboto',Helvetica] text-[13.4px] font-normal leading-[normal] text-[#141a19]">
                      {step.title}
                    </span>
                    <span className="self-stretch font-['Roboto',Helvetica] text-[11.5px] font-light leading-[normal] text-[#626b68]">
                      {step.description}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
          <Button
            type="button"
            className="h-[49.62px] w-full rounded-[953.24px] bg-[#003935] font-['Roboto',Helvetica] text-[14.3px] font-normal leading-[normal] text-white hover:bg-[#003935]/90"
          >
            Start my estimate
          </Button>
          <p className="self-stretch text-center font-['Roboto',Helvetica] text-[11.5px] font-light leading-[normal] text-[#626b68]">
            No email needed · Nothing is stored · About one minute
          </p>
          <p className="self-stretch text-center font-['Roboto',Helvetica] text-[10.5px] font-light leading-[normal] text-[#626b68]">
            Real quotes come from our insurance partner, BriteCo
          </p>
        </CardContent>
      </Card>
    </section>
  );
};
