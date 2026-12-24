import type { ReactNode } from "react";

import { SocialProvider } from "@/components/social-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return <SocialProvider>{children}</SocialProvider>;
}
