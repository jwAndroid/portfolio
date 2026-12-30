import { memo } from "react";

import { defaultProjects, type ProjectItem } from "./data";
import {
  Card,
  CardBody,
  CardDesc,
  CardMeta,
  Cards,
  CardTitle,
  Head,
  MoreLink,
  SectionTitle,
  Thumb,
} from "./styles";

function FeaturedProjects({
  projects = defaultProjects,
  viewAllHref = "/projects",
}: {
  projects?: ProjectItem[];
  viewAllHref?: string;
}) {
  return (
    <div style={{ paddingBottom: 60, marginTop: 40 }}>
      <Head>
        <SectionTitle>Featured Projects</SectionTitle>
        <MoreLink to={viewAllHref}>View all →</MoreLink>
      </Head>

      <Cards>
        {projects.map((project) => (
          <Card key={project.title} to={project.href ?? "/projects"}>
            <Thumb image={project.image} gradient={project.gradient} />
            <CardBody>
              <CardTitle>{project.title}</CardTitle>
              <CardDesc>{project.description}</CardDesc>
              <CardMeta>
                <b>{project.stack}</b>
                <span>{project.year}</span>
              </CardMeta>
            </CardBody>
          </Card>
        ))}
      </Cards>
    </div>
  );
}

export default memo(FeaturedProjects);
