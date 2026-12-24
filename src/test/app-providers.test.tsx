import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppProviders } from "@/components/app-providers";
import { useSocial } from "@/components/social-provider";

function SocialProbe() {
  const social = useSocial();
  return <span>{social.communities.length}</span>;
}

describe("AppProviders", () => {
  it("provides social context to the rendered application", () => {
    render(
      <AppProviders>
        <SocialProbe />
      </AppProviders>,
    );

    expect(Number(screen.getByText(/\d+/).textContent)).toBeGreaterThan(0);
  });
});
