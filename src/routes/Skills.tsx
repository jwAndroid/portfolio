import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { SkillList } from "../components";

function Skills() {
  return (
    <>
      <Helmet title="Skills" />
      <SkillList />
    </>
  );
}

export default memo(Skills);
