import type { PropsWithChildren } from "react";

export default function Background({ children }: PropsWithChildren) {
    return (
        <div className="bg-linear-to-t from-bg-from to-bg-to h-screen">
            {children}
        </div>
    );
}
