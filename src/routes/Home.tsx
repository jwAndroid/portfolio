import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { HomePage } from "../components";

function Home() {
  return (
    <>
      <Helmet title="JW | Application Developer" />

      <HomePage />
    </>
  );
}

export default memo(Home);
