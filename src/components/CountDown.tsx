import { useCountdown } from "../useCountdown";
import CardCenteredContents from "./Card";
import type { PropsWithChildren } from "react";

function DateContainer({ children }: PropsWithChildren) {
    return (
        <div className="flex flex-col justify-around items-center">
            {children}
        </div>
    )
}

interface CountDownParams {
    date: number,
}

export default function CountDown({ date }: CountDownParams) {
    const timeLeft = useCountdown(date);
    const measurements = ['days', 'hours', 'minutes', 'seconds'] as const;

    if (timeLeft) {
        return (
            <div className="flex flex-row justify-around flex-wrap gap-y-2">
                {measurements.map((measurement) => (
                <div className="mx-20" key={measurement}>
                    <CardCenteredContents key={measurement}>
                        <DateContainer>
                        <h1 className="text-9xl tabular-nums">{timeLeft[measurement]}</h1>
                        <h1 className="capitalize">{measurement.toUpperCase()}</h1>
                        </DateContainer>
                    </CardCenteredContents>
                </div>
                ))}
            </div>
        );
    } else {
        return (
            <h1>Done!</h1>
        );
    }
}