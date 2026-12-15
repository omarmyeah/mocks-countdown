import type { nowHook } from "@/helpers/types";
import type { PropsWithChildren } from "react";
import { useCountdown } from "../helpers/useCountdown";
import CardCenteredContents from "./Card";

function DateContainer({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col justify-around items-center">{children}</div>
  );
}

const formatNumber = (num: number) => String(num).padStart(2, "0");

interface CountDownParams extends nowHook {
  date: number;
}

export default function CountDown({ date, now, setNow }: CountDownParams) {
  const timeLeft = useCountdown({
    targetMs: date,
    now: now,
    setNow: setNow,
  });
  const measurements = ["days", "hours", "minutes", "seconds"] as const;

  if (timeLeft) {
    return (
      <div className="flex flex-row justify-around flex-wrap gap-y-18">
        {measurements.map((measurement) => (
          <div className="mx-20" key={measurement}>
            <CardCenteredContents>
              <DateContainer>
                <h1 className="text-9xl tabular-nums">
                  {formatNumber(timeLeft[measurement])}
                </h1>
                <h1 className="capitalize text-foreground">
                  {timeLeft[measurement] == 1
                    ? measurement.slice(0, -1).toUpperCase()
                    : measurement.toUpperCase()}
                </h1>
              </DateContainer>
            </CardCenteredContents>
          </div>
        ))}
      </div>
    );
  } else {
    return <h1>Done!</h1>;
  }
}
