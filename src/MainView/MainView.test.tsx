import { render, screen } from "@testing-library/react";
import type { ComponentType, ReactNode } from "react";
import { MemoryRouter } from "react-router";
import MainView from "./MainView";

vi.mock("@solid/react", () => ({
  Value: () => null,
  Image: () => null,
  AuthButton: () => null,
  withWebId: (Component: ComponentType<{ webId?: string }>) => Component,
  List: ({ container }: { container?: (items: ReactNode[]) => ReactNode }) =>
    container ? container([]) : null,
  useLDflex: () => [[], false, undefined],
}));

const webid = "https://example.com/100%done#me";

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <MainView />
    </MemoryRouter>
  );
}

it("keeps the navbar and profile up for a WebID that contains a literal percent sign", () => {
  renderAt(`/${encodeURIComponent(webid)}/`);

  const input = screen.getByLabelText(
    "WebID or profile URL"
  ) as HTMLInputElement;
  expect(input.value).toBe(webid);
  expect(screen.getByRole("heading", { name: "About" })).toBeTruthy();
  expect(
    screen.queryByText(/could not load data from this solid pod/i)
  ).toBeNull();

  const about = screen.getByRole("link", { name: "About" });
  const href = about.getAttribute("href") ?? "";
  expect(href).toContain("100%25done");
  expect(href.includes("#")).toBe(false);
});

it("renders the friends page for a WebID that contains a literal percent sign", () => {
  renderAt(`/${encodeURIComponent(webid)}/friends/`);

  expect(screen.getByRole("heading", { name: "Friends" })).toBeTruthy();
  const input = screen.getByLabelText(
    "WebID or profile URL"
  ) as HTMLInputElement;
  expect(input.value).toBe(webid);
});
