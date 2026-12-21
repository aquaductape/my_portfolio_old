import React, { Fragment, Suspense } from "react";
import Navigation from "./components/layout/Navigation/Navigation";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Graph from "./components/Graph";
import SVGDefs from "./components/SVG/SVGDefs";
import { setTheme, themeKey } from "./utils/settings";

const Skills = React.lazy(() =>
  import(/* webpackChunkName: "skills" */ "./components/Skills/Skills")
);
const Footer = React.lazy(() =>
  import(/* webpackChunkName: "footer" */ "./components/layout/Footer/Footer")
);

try {
  const theme = localStorage.getItem(themeKey);
  if (theme) setTheme(theme);
} catch {
  // Keep the default theme when browser storage is disabled.
}

const App: React.FC = () => {
  return (
    <Fragment>
      <Navigation></Navigation>
      <AboutMe></AboutMe>
      <Suspense fallback={<div>Loading...</div>}>
        <Skills></Skills>
      </Suspense>
      <Projects></Projects>
      <Graph></Graph>
      <Suspense fallback={<div>Loading...</div>}>
        <Footer></Footer>
      </Suspense>
      <SVGDefs></SVGDefs>
    </Fragment>
  );
};

export default App;
