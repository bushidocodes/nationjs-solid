import { fireEvent, render, screen } from "@testing-library/react";
import {
  MemoryRouter,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router";
import TimelineTopSection from "./TimelineTopSection";

const webId = "https://ruben.verborgh.org/profile/#me";
const encodedWebId = encodeURIComponent(webId);

vi.mock("@solid/react", () => ({
  Image: () => null,
  Value: () => null,
}));

function LocationProbe() {
  const { pathname } = useLocation();
  return <div data-testid="pathname">{pathname}</div>;
}

function ProfileAtWebId() {
  const webid = useParams().webid ?? "";
  return <TimelineTopSection webid={webid} />;
}

it("keeps the WebID as one encoded segment when opening Friends", () => {
  render(
    <MemoryRouter initialEntries={[`/${encodedWebId}/`]}>
      <LocationProbe />
      <Routes>
        <Route path="/:webid/*" element={<ProfileAtWebId />} />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole("link", { name: "Friends" }));

  expect(screen.getByTestId("pathname").textContent).toBe(
    `/${encodedWebId}/friends/`
  );
});
