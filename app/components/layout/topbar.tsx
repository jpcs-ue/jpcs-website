import { FloatingBar } from "./floating-bar";
import { PhoneMenu } from "./phone-menu";

/** Floats at the top from `md` up. On phones it is a button at the bottom. */
export function Topbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-0 z-10 md:top-4 md:bottom-auto">
      <PhoneMenu />
      <FloatingBar />
    </header>
  );
}
