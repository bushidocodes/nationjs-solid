import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import FriendsSection from "./FriendsSection";

const EMPTY = "No friends listed in this SOLID profile.";
const FAILED = "Could not load friends from this SOLID profile.";

const { useLDflex } = vi.hoisted(() => ({
  useLDflex: vi.fn(),
}));

vi.mock("@solid/react", () => ({
  useLDflex: (expression: string, listMode?: boolean) =>
    useLDflex(expression, listMode),
  Image: (props: { className?: string }) => (
    <img alt="" className={props.className} />
  ),
  Value: ({ src }: { src: string }) => <span>{src}</span>,
  // List only forwards items. It starts from [] and hides pending and error,
  // which is the contract that made the empty copy flash.
  List: ({
    src,
    container,
    children,
  }: {
    src: string;
    container?: (items: ReactNode[]) => ReactNode;
    children?: (item: { id: string }) => ReactNode;
  }) => {
    const [items] = useLDflex(src, true) as [{ id: string }[]];
    const rendered = (items ?? []).map((item) =>
      children ? children(item) : null
    );
    return container ? container(rendered) : rendered;
  },
}));

function renderFriends(webid: string) {
  render(
    <MemoryRouter>
      <FriendsSection webid={webid} />
    </MemoryRouter>
  );
}

it("does not show an empty friends list while the query is still pending", () => {
  const webid = "https://example.com/100%done#me";
  useLDflex.mockReturnValue([[], true, undefined]);

  renderFriends(webid);

  expect(useLDflex).toHaveBeenCalledWith(`[${webid}].friends`, true);
  expect(screen.getByRole("heading", { name: "Friends" })).toBeTruthy();
  expect(screen.queryByText(EMPTY)).toBeNull();
  expect(screen.queryByText(FAILED)).toBeNull();
});

it("shows the empty friends message once the query settles with no friends", () => {
  useLDflex.mockReturnValue([[], false, undefined]);

  renderFriends("https://example.test/profile#me");

  expect(screen.getByText(EMPTY)).toBeTruthy();
  expect(screen.queryByText(FAILED)).toBeNull();
});

it("does not present a failed friends query as an empty profile", () => {
  useLDflex.mockReturnValue([[], false, new Error("network")]);

  renderFriends("https://example.test/profile#me");

  expect(screen.queryByText(EMPTY)).toBeNull();
  expect(screen.getByText(FAILED)).toBeTruthy();
});

it("lists friends returned by the query", () => {
  useLDflex.mockReturnValue([
    [{ id: "https://friend.example/#me" }],
    false,
    undefined,
  ]);

  renderFriends("https://example.test/profile#me");

  expect(screen.queryByText(EMPTY)).toBeNull();
  expect(screen.getByRole("link").getAttribute("href")).toBe(
    `/${encodeURIComponent("https://friend.example/#me")}`
  );
  expect(screen.getByText("[https://friend.example/#me].name")).toBeTruthy();
});
