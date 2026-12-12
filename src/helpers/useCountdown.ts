import { useEffect } from "react";
import type { nowHook } from "@/helpers/types";

interface DividedTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface useCountdownParams extends nowHook {
  targetMs: number;
}

export const useCountdown = ({ targetMs, now, setNow }: useCountdownParams) => {
  // the strat is that we're gnna calculate the time every sec.
  // i dont think we need to just reduce the seconds by itself
  // without recalculating because this isnt server side
  // so performance doesnt really matter nor does compute power.

  const calculateTimeLeft = (
    now: number,
    targetMs: number,
  ): DividedTime | false => {
    // if past targetMs then
    // Date.now() returns ms not s so we're gnna work in terms of that.
    const difference = targetMs - now;
    // console.log(difference) -> -1794433222350

    if (difference <= 0) {
      return false;
    }

    return {
      /*use uhh this kinda division idk what to call it
            the one that discards remainder
            To determine minutes secs and stuff
            we're starting from milliseconds
            */

      // first 60 se
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),

      //
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),

      // same thing here but for minutes. eg. turn 155 mins to 35.
      minutes: Math.floor((difference / (1000 * 60)) % 60),

      // first convert to secs then mod 60,
      // to eliminate large sec numbers eg. 60 and make it between 0-60
      // This extra time doesnt vanish; its handled in the unit above
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  /*const [timeLeft, setTimeLeft] = useState<DividedTime | false>(() =>
    calculateTimeLeft(targetMs),
  );*/

  const timeLeft = calculateTimeLeft(now, targetMs);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
    // 1000ms for per second
  }, [setNow]);

  // finally return timeLeft a state that updates dynamically
  return timeLeft;
};
