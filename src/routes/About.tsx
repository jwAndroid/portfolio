import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { AboutPage } from "../components";

function About() {
  return (
    <>
      <Helmet title="About" />
      <AboutPage />
    </>
  );
}

export default memo(About);
