import { memo } from "react";
import { Helmet } from "react-helmet-async";

import { useReveal } from "../../hooks";

import { activities, defaultDesc, detailPath, featured, sideProjects, workProjects } from "./data";
import {
  ActIcon,
  ActLabel,
  ActList,
  ActRight,
  ActRow,
  Badge,
  Card,
  CardBody,
  Chip,
  ChipList,
  Container,
  Desc,
  FeaturedBody,
  FeaturedCard,
  Go,
  Grid,
  Placeholder,
  SectionTitle,
  Subtitle,
  Thumb,
  Title,
} from "./styles";
import type { FeaturedData, LinkableProps, Project, ThumbnailProps } from "./types";

function Thumbnail({
  image,
  title,
  grad,
  color = "#fff",
  size,
  label,
}: ThumbnailProps) {
  return (
    <Thumb>
      {image ? (
        <img src={image} alt={title} />
      ) : (
        <Placeholder bg={grad} fg={color} size={size}>
          {label}
        </Placeholder>
      )}
    </Thumb>
  );
}

function Chips({ items, spacing }: { items: string[]; spacing?: string }) {
  return (
    <ChipList spacing={spacing}>
      {items.map((chip) => (
        <Chip key={chip}>{chip}</Chip>
      ))}
    </ChipList>
  );
}

function FeaturedProject({
  project,
  to,
}: {
  project: FeaturedData;
} & LinkableProps) {
  const { title, desc, chips, grad, color, image } = project;
  const [ref, visible] = useReveal<HTMLAnchorElement>();

  return (
    <FeaturedCard ref={ref} visible={visible} to={to}>
      <Thumbnail
        image={image}
        title={title}
        grad={grad}
        color={color}
        size="14px"
        label="[ 대표 프로젝트 이미지 ]"
      />
      <FeaturedBody>
        <Badge>Featured</Badge>
        <h2>{title}</h2>
        <p>{desc}</p>
        <Chips items={chips} spacing="0" />
        <Go>자세히 보기 →</Go>
      </FeaturedBody>
    </FeaturedCard>
  );
}

function ProjectCard({
  project,
  to,
}: {
  project: Project;
} & LinkableProps) {
  const { title, desc = defaultDesc, chips, grad, color, image } = project;

  const [ref, visible] = useReveal<HTMLAnchorElement>();

  return (
    <Card ref={ref} visible={visible} to={to}>
      <Thumbnail
        image={image}
        title={title}
        grad={grad}
        color={color}
        label="[ 이미지 ]"
      />

      <CardBody>
        <h3>{title}</h3>
        <Desc>{desc}</Desc>
        <Chips items={chips} />
      </CardBody>
    </Card>
  );
}

function ProjectsPage() {
  return (
    <Container>
      <Helmet title="Projects" />

      <Title>Projects</Title>
      <Subtitle>지금까지 만들어온 프로젝트들</Subtitle>

      <FeaturedProject project={featured} to={detailPath(featured.title)} />

      <SectionTitle>
        Client &amp; Work <span>회사·클라이언트 프로젝트</span>
      </SectionTitle>

      <Grid>
        {workProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            to={detailPath(project.title)}
          />
        ))}
      </Grid>

      <SectionTitle>
        Side Projects <span>개인 프로젝트 · 실험</span>
      </SectionTitle>
      <Grid>
        {sideProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            to={detailPath(project.title)}
          />
        ))}
      </Grid>

      <SectionTitle>
        Also working on <span>기록 · 오픈소스 · 유틸</span>
      </SectionTitle>
      <ActList>
        {activities.map(({ icon, label, desc, right }) => (
          <ActRow key={label}>
            <ActIcon>{icon}</ActIcon>
            <ActLabel>
              <b>{label}</b> <span>— {desc}</span>
            </ActLabel>
            <ActRight>{right}</ActRight>
          </ActRow>
        ))}
      </ActList>
    </Container>
  );
}

export default memo(ProjectsPage);
