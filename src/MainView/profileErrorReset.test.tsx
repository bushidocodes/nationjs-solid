import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType, ReactNode } from "react";
import { createElement } from "react";
import { MemoryRouter } from "react-router";
import MainView from "./MainView";

vi.mock("@solid/react", () => ({
  Value: () => null,
  Image: () => null,
  AuthButton: () => null,
  withWebId: (Component: ComponentType<{ webId?: string }>) => Component,
  List: ({ container }: { container?: (items: ReactNode[]) => ReactNode }) =>
    container ? container([]) : null,
}));

vi.mock("./scenes/ProfileView/TimelineTopSection", () => ({
  default: function TimelineTopSection({ webid }: { webid: string }) {
    if (webid.includes("broken")) {
      throw new Error("broken profile render");
    }
    return createElement("h2", null, `Timeline ${webid}`);
  },
}));

it("clears the profile error when the WebID changes", () => {
  render(
    <MemoryRouter
      initialEntries={[`/${encodeURIComponent("https://example.com/broken")}`]}
    >
      <MainView />
    </MemoryRouter>
  );

  expect(
    screen.getByText(/could not load data from this solid pod/i)
  ).toBeTruthy();

  fireEvent.change(screen.getByLabelText("WebID or profile URL"), {
    target: { value: "https://example.com/ok" },
  });
  fireEvent.click(screen.getByRole("button", { name: "View" }));

  expect(
    screen.queryByText(/could not load data from this solid pod/i)
  ).toBeNull();
  expect(
    screen.getByRole("heading", { name: "Timeline https://example.com/ok" })
  ).toBeTruthy();
});
