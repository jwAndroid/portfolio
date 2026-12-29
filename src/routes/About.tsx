import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { Form } from "../components";

function About() {
  return (
    <>
      <Helmet title="About" />
      <Form />
    </>
  );
}

export default memo(About);
