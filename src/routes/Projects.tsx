import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { ProjectsPage } from "../components";

function Projects() {
  return (
    <>
      <Helmet title="Projects" />
      <ProjectsPage />
    </>
  );
}

export default memo(Projects);
