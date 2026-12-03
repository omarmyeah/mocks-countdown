import type { PropsWithChildren } from "react";

export default function CardCenteredContents({children}: PropsWithChildren) {
    return (
        <div className="rounded-2xl bg-white/10 flex justify-center items-center p-5">
            {children}
        </div>
    );
}