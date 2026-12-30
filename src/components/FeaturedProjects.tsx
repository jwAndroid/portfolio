import styled from "@emotion/styled";
import { memo } from "react";

const MOBILE = "@media (max-width: 800px)";

type ProjectItem = {
  title: string;
  description: string;
  stack: string;
  year: string;
  /** 썸네일 이미지 URL. 없으면 gradient로 대체 */
  image?: string;
  /** image가 없을 때 사용할 그라데이션 */
  gradient?: string;
  href?: string;
};

const defaultProjects: ProjectItem[] = [
  {
    title: "Mobile Commerce App",
    description: "결제·푸시·인증 통합 커머스 앱",
    stack: "React Native",
    year: "2025",
    gradient: "linear-gradient(135deg, #4f46e5, #2dd4bf)",
    href: "/projects",
  },
  {
    title: "Admin Dashboard",
    description: "실시간 데이터 시각화 대시보드",
    stack: "Next.js",
    year: "2024",
    gradient: "linear-gradient(135deg, #7c3aed, #f472b6)",
    href: "/projects",
  },
  {
    title: "Real-time Chat",
    description: "WebSocket 메시지 동기화",
    stack: "Firebase",
    year: "2024",
    gradient: "linear-gradient(135deg, #0d9488, #4f46e5)",
    href: "/projects",
  },
];

const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 8px;
`;

const SectionTitle = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: theme.color.chip,

  "&::before": {
    content: '""',
    width: 28,
    height: 1,
    background: theme.color.chip,
  },
}));

const MoreLink = styled.a(({ theme }) => ({
  fontSize: 13,
  color: theme.color.textSecondary,
  transition: "color .2s",

  "&:hover": {
    color: theme.color.chip,
  },
}));

const Cards = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;

  ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.a(({ theme }) => ({
  display: "block",
  border: `1px solid ${theme.color.border}`,
  borderRadius: 16,
  overflow: "hidden",
  background: `color-mix(in srgb, ${theme.color.surface} 60%, transparent)`,
  transition: "transform .25s, border-color .25s",

  "&:hover": {
    transform: "translateY(-4px)",
    borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, ${theme.color.border})`,
  },
}));

const Thumb = styled.div<{ image?: string; gradient?: string }>(
  ({ image, gradient }) => ({
    height: 130,
    position: "relative",
    background: image
      ? `url(${image}) center / cover no-repeat`
      : (gradient ?? "linear-gradient(135deg, #4f46e5, #2dd4bf)"),

    "&::after": {
      content: '""',
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, transparent 55%, rgba(9,9,11,.55))",
    },
  }),
);

const CardBody = styled.div`
  padding: 16px 18px 18px;
`;

const CardTitle = styled.div(({ theme }) => ({
  fontSize: 16,
  fontWeight: 700,
  color: theme.color.text,
}));

const CardDesc = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 5,
  lineHeight: 1.5,
}));

const CardMeta = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginTop: 12,
  fontSize: 11,
  color: theme.color.textSecondary,

  "& b": {
    color: theme.color.chip,
    fontWeight: 700,
  },
}));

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
        <MoreLink href={viewAllHref}>View all →</MoreLink>
      </Head>

      <Cards>
        {projects.map((project) => (
          <Card key={project.title} href={project.href ?? "#"}>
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
