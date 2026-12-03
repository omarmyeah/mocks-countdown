import type { ReactNode } from "react";

interface NavbarProps {
    CenteredItems: ReactNode;
}

export default function Navbar({ CenteredItems }: NavbarProps) {
    return (
        <nav className="bg-transparent flex flex-row justify-center py-5 absolute top-0 left-0 w-full z-50">
            {CenteredItems}
        </nav>
    );
}