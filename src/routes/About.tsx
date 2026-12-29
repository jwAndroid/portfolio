import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { AboutResume } from "../components";

function About() {
  return (
    <>
      <Helmet title="About" />
      <AboutResume />
    </>
  );
}

export default memo(About);
