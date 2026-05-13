import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const screenText = {
  title: "Welcome back",
  description: "Enter your email to continue",
  email: "name@example.com",
  action: "Continue",
  time: "9:41",
};

export const Layout = (): JSX.Element => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#efefef] p-4">
      <Card
        className="relative flex min-h-[882px] w-full max-w-[377px] flex-col overflow-hidden rounded-[32px] border-0 bg-[#f8f8f8] shadow-[0px_20px_50px_rgba(0,0,0,0.06)]"
        data-model-id="133:852"
      >
        <CardContent className="flex h-full flex-1 flex-col p-0">
          <header className="flex h-9 items-center px-6 pt-3">
            <p className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] tracking-[0] text-black">
              {screenText.time}
            </p>
          </header>
          <section className="flex flex-1 flex-col px-6 pt-[46px]">
            <button
              type="button"
              aria-label="Go back"
              className="flex h-10 w-10 items-center justify-start rounded-full text-[#201e1e] transition-colors hover:text-black"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="9"
                height="16"
                viewBox="0 0 9 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7.5 1.5L1.5 8L7.5 14.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="mt-[42px] flex flex-col">
              <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                {screenText.title}
              </h1>
              <p className="mt-2 [font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
                {screenText.description}
              </p>
            </div>
            <form className="mt-10 flex flex-col gap-[18px]">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <Input
                id="email"
                type="email"
                defaultValue={screenText.email}
                className="h-[47px] rounded-[10px] border border-[#16161626] bg-white px-4 [font-family:'Poppins',Helvetica] text-sm font-normal leading-normal tracking-[0] text-[#212121] shadow-none placeholder:text-[#212121]"
              />
              <Button
                type="submit"
                className="h-auto min-h-14 rounded-[50px] bg-[#ba9156] px-8 py-4 [font-family:'Poppins',Helvetica] text-base font-semibold leading-6 tracking-[0] text-white shadow-[0px_4px_14px_#ba91564c] hover:bg-[#ba9156]/95"
              >
                {screenText.action}
              </Button>
            </form>
          </section>
          <footer className="flex justify-center px-6 pb-[8px] pt-6">
            <div className="h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]" />
          </footer>
        </CardContent>
      </Card>
    </main>
  );
};
