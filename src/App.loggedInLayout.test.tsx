import { render, screen } from "@testing-library/react";
import type { ComponentType, ReactNode } from "react";
import App from "./App";

const auth = vi.hoisted(() => ({ loggedIn: true }));

vi.mock("@solid/react", () => ({
  LoggedIn: ({ children }: { children?: ReactNode }) =>
    auth.loggedIn ? (children ?? null) : null,
  LoggedOut: ({ children }: { children?: ReactNode }) =>
    auth.loggedIn ? null : (children ?? null),
  AuthButton: () => null,
  Image: () => null,
  Value: () => null,
  withWebId: (Component: ComponentType<{ webId?: string }>) => Component,
  List: () => null,
}));

function shellOf(container: HTMLElement) {
  const shell = container.firstElementChild as HTMLElement | null;
  expect(shell).toBeTruthy();
  return shell as HTMLElement;
}

it("places the logged-in navbar and page in separate grid rows", () => {
  auth.loggedIn = true;
  const { container } = render(<App />);
  const shell = shellOf(container);

  expect(shell.childElementCount).toBe(2);
  expect(shell.children[0].contains(screen.getByAltText("logo"))).toBe(true);
  expect(shell.children[0].textContent).not.toContain("Cool Profiles");
  expect(shell.children[1].textContent).toContain("Cool Profiles");
});

it("keeps the logged-out navbar and form in separate grid rows", () => {
  auth.loggedIn = false;
  const { container } = render(<App />);
  const shell = shellOf(container);

  expect(shell.childElementCount).toBe(2);
  expect(shell.children[0].textContent).toContain("solid");
  expect(shell.children[1].textContent).not.toContain("solid");
});
