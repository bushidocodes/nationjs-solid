import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import AboutSection from "./AboutSection";

vi.mock("@solid/react", () => ({
  Value: ({ src }: { src: string }) => <span>{src}</span>,
  List: ({
    src,
    children,
  }: {
    src: string;
    children?: (item: { id: string }) => ReactNode;
  }) => {
    if (!src.endsWith(".weblog") || !children) {
      return null;
    }
    return (
      <>
        {children({ id: "javascript:alert(1)" })}
        {children({ id: "https://example.com/blog" })}
        {children({ id: "http://example.com/site" })}
      </>
    );
  },
}));

it("uses a WebID that contains a literal percent sign as-is", () => {
  const webid = "https://example.com/100%done#me";
  render(<AboutSection webid={webid} />);

  const source = screen.getByRole("link", { name: webid });
  expect(source.getAttribute("href")).toBe(webid);
  expect(screen.getByText(`[${webid}].firstName`)).toBeTruthy();
});

it("does not turn a percent-encoded sequence into a space", () => {
  const webid = "https://example.com/my%20page";
  render(<AboutSection webid={webid} />);

  expect(screen.getByText(webid)).toBeTruthy();
  expect(screen.queryByText("https://example.com/my page")).toBeNull();
  expect(screen.getByText(`[${webid}].familyName`)).toBeTruthy();
});

it("puts http and https links inside list items", () => {
  const { container } = render(
    <AboutSection webid="https://example.com/#me" />
  );

  for (const name of [
    "https://example.com/blog",
    "http://example.com/site",
    "https://example.com/#me",
  ]) {
    const link = screen.getByRole("link", { name });
    expect(link.tagName).toBe("A");
    expect(link.parentElement?.tagName).toBe("LI");
    expect(link.querySelector("li")).toBeNull();
  }

  expect(container.querySelector("a > li")).toBeNull();
  expect(container.querySelectorAll("li > a")).toHaveLength(3);
});

it("only links http and https terms from the profile", () => {
  render(<AboutSection webid="javascript:alert(document.domain)" />);

  expect(
    screen.queryByRole("link", { name: "javascript:alert(1)" })
  ).toBeNull();
  expect(
    screen.queryByRole("link", { name: "javascript:alert(document.domain)" })
  ).toBeNull();
  expect(screen.getByText("javascript:alert(1)")).toBeTruthy();
  expect(screen.getByText("javascript:alert(document.domain)")).toBeTruthy();

  expect(
    screen
      .getByRole("link", { name: "https://example.com/blog" })
      .getAttribute("href")
  ).toBe("https://example.com/blog");
  expect(
    screen
      .getByRole("link", { name: "http://example.com/site" })
      .getAttribute("href")
  ).toBe("http://example.com/site");
});
