import type { PropsWithChildren } from "react";

export default function Background({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="fixed inset-0 -z-10">
        <div className="" id="stars">

        </div>
      </div>
        {children}
    </div>
  );
}
