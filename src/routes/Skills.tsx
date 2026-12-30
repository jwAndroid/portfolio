import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { SkillsPage } from "../components";

function Skills() {
  return (
    <>
      <Helmet title="Skills" />
      <SkillsPage />
    </>
  );
}

export default memo(Skills);
