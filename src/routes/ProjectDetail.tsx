import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { ProjectDetailPage } from "../components";

function ProjectDetail() {
  return (
    <>
      <Helmet title="Detail" />
      <ProjectDetailPage />
    </>
  );
}

export default memo(ProjectDetail);
