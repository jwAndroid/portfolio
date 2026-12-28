import styled from "@emotion/styled";
import { memo } from "react";

const MOBILE = "@media (max-width: 800px)";

type ProjectItem = {
  title: string;
  description: string;
  stacks: string[];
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
    description: "React Native 기반 커머스 앱 — 결제/푸시/인증 통합",
    stacks: ["React Native", "Firebase", "Redux"],
    year: "2025",
    gradient: "linear-gradient(135deg, #4f46e5, #2dd4bf)",
    href: "/projects",
  },
  {
    title: "Admin Dashboard",
    description: "실시간 데이터 시각화 대시보드 — 차트/필터/권한 관리",
    stacks: ["Next.js", "TypeScript", "D3"],
    year: "2024",
    gradient: "linear-gradient(135deg, #7c3aed, #f472b6)",
    href: "/projects",
  },
  {
    title: "Real-time Chat Service",
    description: "WebSocket 기반 채팅 — 메시지 동기화/읽음 표시",
    stacks: ["React", "Firebase", "WebSocket"],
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

const SectionNum = styled.div(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.15em",
  color: theme.color.chip,
  marginBottom: 8,
}));

const SectionTitle = styled.div(({ theme }) => ({
  fontSize: 13,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: theme.color.textSecondary,
}));

const MoreLink = styled.a(({ theme }) => ({
  fontSize: 13,
  color: theme.color.textSecondary,
  transition: "color .2s",

  "&:hover": {
    color: theme.color.chip,
  },
}));

const List = styled.div`
  margin-top: 24px;
`;

const Item = styled.a(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: 28,
  padding: "22px 12px",
  margin: "0 -12px",
  borderBottom: `1px solid ${theme.color.border}`,
  color: "inherit",
  textDecoration: "none",
  transition: "background .2s",

  "&:first-of-type": {
    borderTop: `1px solid ${theme.color.border}`,
  },

  "&:hover": {
    background: `color-mix(in srgb, ${theme.color.surface} 50%, transparent)`,
  },

  [MOBILE]: {
    gap: 16,
    padding: "18px 8px",
    margin: "0 -8px",
  },
}));

const Num = styled.span(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  color: theme.color.textSecondary,
  width: 32,
  fontVariantNumeric: "tabular-nums",
  flexShrink: 0,
}));

const Thumb = styled.div<{ image?: string; gradient?: string }>(
  ({ image, gradient }) => ({
    width: 160,
    height: 96,
    flexShrink: 0,
    borderRadius: 10,
    background: image
      ? `url(${image}) center / cover no-repeat`
      : (gradient ?? "linear-gradient(135deg, #4f46e5, #2dd4bf)"),

    [MOBILE]: {
      width: 110,
      height: 70,
    },
  }),
);

const Info = styled.div`
  flex: 1;
  min-width: 0;
`;

const ItemTitle = styled.h3(({ theme }) => ({
  margin: 0,
  fontSize: 17,
  fontWeight: 700,
  color: theme.color.text,
}));

const ItemDesc = styled.p(({ theme }) => ({
  margin: "4px 0 0",
  fontSize: 13,
  color: theme.color.textSecondary,
}));

const Tags = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 10px;
  flex-wrap: wrap;

  ${MOBILE} {
    display: none;
  }
`;

const Tag = styled.span(({ theme }) => ({
  fontSize: 11,
  fontWeight: 600,
  color: theme.color.textSecondary,
  border: `1px solid ${theme.color.border}`,
  borderRadius: 999,
  padding: "3px 10px",
}));

const Year = styled.span(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  flexShrink: 0,
}));

const Arrow = styled.span(({ theme }) => ({
  fontSize: 18,
  color: theme.color.textSecondary,
  flexShrink: 0,
  transition: "transform .2s, color .2s",
}));

const ListItem = styled.div(({ theme }) => ({
  "&:hover ${Arrow}": {
    transform: "translateX(4px)",
    color: theme.color.chip,
  },
}));

function SelectedProjects({
  projects = defaultProjects,
  viewAllHref = "/projects",
}: {
  projects?: ProjectItem[];
  viewAllHref?: string;
}) {
  return (
    <div style={{ paddingBottom: 100 }}>
      <Head>
        <div>
          <SectionNum>05</SectionNum>
          <SectionTitle>Selected Projects</SectionTitle>
        </div>
        <MoreLink href={viewAllHref}>View all →</MoreLink>
      </Head>

      <List>
        {projects.map((project, index) => (
          <ListItem key={project.title}>
            <Item href={project.href ?? "#"}>
              <Num>{String(index + 1).padStart(2, "0")}</Num>
              <Thumb image={project.image} gradient={project.gradient} />
              <Info>
                <ItemTitle>{project.title}</ItemTitle>
                <ItemDesc>{project.description}</ItemDesc>
                <Tags>
                  {project.stacks.map((stack) => (
                    <Tag key={stack}>{stack}</Tag>
                  ))}
                </Tags>
              </Info>
              <Year>{project.year}</Year>
              <Arrow aria-hidden="true">→</Arrow>
            </Item>
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default memo(SelectedProjects);
