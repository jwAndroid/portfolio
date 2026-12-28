import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { Projects as ProjectsList } from "../components";

function Projects() {
  return (
    <>
      <Helmet title="Projects" />
      <ProjectsList />
    </>
  );
}

export default memo(Projects);
