import { LoggedIn, LoggedOut } from "@solid/react";
import { BrowserRouter as Router } from "react-router";
import styled from "styled-components";
import Login from "./LogIn/Login";
import MainView from "./MainView";
import { sizes } from "./theme";

const AppWrapper = styled.div`
  height: 100%;
  display: grid;
  grid-template-rows: ${sizes.navbarHeight} minmax(0, 1fr);
  grid-template-columns: 100%;
  text-align: left;
`;

function App() {
  return (
    <Router>
      <AppWrapper>
        <LoggedIn>
          <MainView />
        </LoggedIn>
        <LoggedOut>
          <Login />
        </LoggedOut>
      </AppWrapper>
    </Router>
  );
}

export default App;
