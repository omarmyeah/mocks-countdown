import type { PropsWithChildren } from "react";

export default function Background({ children }: PropsWithChildren) {
    return (
        <div className="flex flex-col min-h-screen bg-linear-to-t from-bg-from to-bg-to">
            {children}
        </div>
    );
}
