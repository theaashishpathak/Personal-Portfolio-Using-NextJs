import type { ReactNode } from "react";

import { PrototypeNavigation } from "@/components/shell/PrototypeNavigation";
import { SceneNavigation } from "@/components/shell/SceneNavigation";

export default function OpeningLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-unfolds-canvas text-unfolds-ink transition-colors duration-200">
      <PrototypeNavigation />
      <main id="main-content">{children}</main>
      <SceneNavigation />
    </div>
  );
}
