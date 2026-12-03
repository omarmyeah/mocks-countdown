import type { ReactNode } from "react";

interface NavbarProps {
    CenteredItems: ReactNode;
}

export default function Navbar({ CenteredItems }: NavbarProps) {
    return (
        <nav className="bg-transparent flex flex-col items-center py-5 absolute top-0 left-0 w-full z-50 gap-5">
            <h1 className="text-5xl text-foreground">Select a Mock Subject</h1>
            <div className="flex flex-wrap justify-center items-center gap-x-20 gap-y-3 max-w-4xl px-4">
                {CenteredItems}
            </div>
        </nav>
    );
}