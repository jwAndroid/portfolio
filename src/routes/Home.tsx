import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { HomeEditorial } from "../components";

function Home() {
  return (
    <>
      <Helmet title="JW | Application Developer" />

      <HomeEditorial />
    </>
  );
}

export default memo(Home);
