import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const watch = {
  name: "Land-dweller",
  image: "https://c.animaapp.com/mrc3613vcP1H29/img/imagewithfallback.png",
  title: "Remove this watch?",
  description:
    "will be removed from your collection and will no longer appear in your watch tracking.",
  note: "You can add it again at any time.",
};

const actions = [
  {
    label: "Keep Watch",
    variant: "primary" as const,
  },
  {
    label: "Remove Watch",
    variant: "ghost" as const,
  },
];

export const RemoveWatch = (): JSX.Element => {
  return (
    <main
      className="flex min-h-[495px] w-full min-w-[420px] items-center justify-center bg-[#f3f3f3] p-7"
      data-model-id="309:892"
    >
      <Card className="w-full max-w-[420px] rounded-[30px] border-0 bg-[#f7f7f7] shadow-[0px_10px_30px_rgba(0,0,0,0.08)]">
        <CardContent className="flex flex-col items-center px-6 pb-10 pt-3">
          <div className="h-[5px] w-9 rounded-full bg-neutral-200" />
          <section className="mt-8 flex flex-col items-center">
            <div className="flex w-24 flex-col items-center rounded-2xl bg-[#f9f8f6] px-2 pb-2 pt-0">
              <div
                className="h-[90px] w-[52px] -mt-2.5 rounded-[2px] bg-cover bg-center bg-no-repeat shadow-[0px_4px_16px_#00000026]"
                style={{ backgroundImage: `url(${watch.image})` }}
                role="img"
                aria-label={watch.name}
              />
              <p className="mt-1.5 text-center [font-family:'Inter',Helvetica] text-xs font-medium leading-[18px] text-[#111111]">
                {watch.name}
              </p>
            </div>
            <header className="mt-7 text-center">
              <h1 className="[font-family:'Roboto',Helvetica] text-[22px] font-semibold leading-[33px] tracking-[-0.66px] text-[#111111]">
                {watch.title}
              </h1>
            </header>
            <p className="mt-3 max-w-[300px] text-center [font-family:'Roboto',Helvetica] text-[15px] font-normal leading-[21px] text-neutral-500">
              <span className="font-semibold text-[#444444]">{watch.name}</span>
              <span> {watch.description}</span>
            </p>
            <p className="mt-3 text-center [font-family:'Roboto',Helvetica] text-[13px] font-normal leading-[19.5px] tracking-[-0.08px] text-neutral-400">
              {watch.note}
            </p>
          </section>
          <section className="mt-8 flex w-full flex-col gap-3">
            {actions.map((action) =>
              action.variant === "primary" ? (
                <Button
                  key={action.label}
                  type="button"
                  className="h-auto min-h-[52px] w-full rounded-2xl bg-[#024b47] px-6 py-3.5 [font-family:'Roboto',Helvetica] text-base font-semibold leading-6 tracking-[-0.31px] text-white hover:bg-[#023f3c]"
                >
                  {action.label}
                </Button>
              ) : (
                <Button
                  key={action.label}
                  type="button"
                  variant="ghost"
                  className="h-auto min-h-[52px] w-full rounded-2xl bg-transparent px-6 py-3.5 [font-family:'Roboto',Helvetica] text-base font-medium leading-6 tracking-[-0.31px] text-[#c74444] hover:bg-transparent hover:text-[#c74444]"
                >
                  {action.label}
                </Button>
              ),
            )}
          </section>
        </CardContent>
      </Card>
    </main>
  );
};
