import { ChevronLeftIcon } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "../../components/ui/input-otp";

const otpSlots = Array.from({ length: 6 }, (_, index) => index);

export const LayoutScreen = (): JSX.Element => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f3f3] p-4">
      <Card
        className="relative flex min-h-[882px] w-full max-w-[377px] flex-col overflow-hidden rounded-3xl border-0 bg-[#f8f8f8] shadow-[0px_20px_60px_rgba(0,0,0,0.06)]"
        data-model-id="133:768"
      >
        <div className="flex h-9 items-center px-6 pt-0">
          <time className="[font-family:'Helvetica-Bold',Helvetica] text-[15px] font-bold leading-[22.5px] text-black">
            9:41
          </time>
        </div>
        <CardContent className="flex flex-1 flex-col px-6 pb-[13px] pt-6">
          <header className="flex flex-col gap-8">
            <Button
              variant="ghost"
              size="icon"
              className="h-auto w-fit p-0 text-[#201e1e] hover:bg-transparent hover:text-[#201e1e]"
              aria-label="Go back"
            >
              <ChevronLeftIcon className="h-6 w-6 stroke-[2.25]" />
            </Button>
            <section className="flex flex-col gap-4">
              <div className="space-y-1.5">
                <h1 className="[font-family:'Oswald',Helvetica] text-3xl font-normal leading-[34px] tracking-[0] text-[#201e1e]">
                  Enter the 6-digit code
                </h1>
                <p className="[font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
                  Sent to{" "}
                  <span className="font-semibold text-[#201e1e]">
                    official@nanoclear.com
                  </span>
                </p>
              </div>
              <Badge
                variant="secondary"
                className="h-auto w-fit rounded-full bg-[#ba91561a] px-3 py-1.5 [font-family:'Poppins',Helvetica] text-xs font-medium leading-[18px] tracking-[0] text-[#ba9156] hover:bg-[#ba91561a]"
              >
                <img
                  className="mr-1.5 h-3.5 w-3.5"
                  alt="Icon"
                  src="https://c.animaapp.com/mox7903t1z7moR/img/icon.svg"
                />
                Verified Nano Clear customer
              </Badge>
            </section>
          </header>
          <section className="mt-8 flex flex-col items-center gap-8">
            <InputOTP maxLength={6} className="w-full justify-center">
              <InputOTPGroup className="flex w-full justify-between gap-0">
                {otpSlots.map((slot) => (
                  <InputOTPSlot
                    key={`otp-slot-${slot}`}
                    index={slot}
                    className="h-[55px] w-[45px] rounded-[10px] border border-[#16161626] bg-white text-base"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
            <p className="[font-family:'Poppins',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#717182]">
              Resend code in 27s
            </p>
          </section>
          <div className="mt-auto flex justify-center">
            <div className="h-[5px] w-[135px] rounded-[100px] bg-[#b8bfc8]" />
          </div>
        </CardContent>
      </Card>
    </main>
  );
};
