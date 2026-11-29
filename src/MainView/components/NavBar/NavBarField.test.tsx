import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import NavBarField from "./NavBarField";

function renderField(webid: string) {
  render(
    <MemoryRouter>
      <NavBarField webid={webid} />
    </MemoryRouter>
  );
  return screen.getByLabelText("WebID or profile URL") as HTMLInputElement;
}

it("shows a WebID that contains a literal percent sign", () => {
  const webid = "https://example.com/100%done#me";
  const input = renderField(webid);
  expect(input.value).toBe(webid);
});

it("keeps a literal percent-encoded sequence in the WebID", () => {
  const webid = "https://example.com/my%20page";
  const input = renderField(webid);
  expect(input.value).toBe(webid);
});
