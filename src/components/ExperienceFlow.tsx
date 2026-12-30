import styled from "@emotion/styled";
import { memo, type CSSProperties } from "react";

const MOBILE = "@media (max-width: 800px)";

const Section = styled.section`
  padding: 56px 0;
`;

const SectionTitle = styled.h2(({ theme }) => ({
  margin: 0,
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontSize: 14,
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

const Flow = styled.div`
  margin-top: 48px;
  position: relative;

  & + & {
    margin-top: 56px;
  }
`;

const FlowLine = styled.div<{ dir: "past" | "now" }>(({ theme, dir }) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: 5,
  height: 2,
  borderRadius: 2,
  background:
    dir === "past"
      ? `linear-gradient(90deg, ${theme.color.border}, ${theme.color.chip})`
      : `linear-gradient(90deg, ${theme.color.chip}, ${theme.color.primary})`,

  [MOBILE]: {
    left: 5,
    right: "auto",
    top: 8,
    bottom: 0,
    width: 2,
    height: "auto",
    background:
      dir === "past"
        ? `linear-gradient(180deg, ${theme.color.border}, ${theme.color.chip})`
        : `linear-gradient(180deg, ${theme.color.chip}, ${theme.color.primary})`,
  },
}));

const FlowItems = styled.div<{ cols: number }>(({ cols }) => ({
  display: "grid",
  gridTemplateColumns: `repeat(${cols}, 1fr)`,

  [MOBILE]: {
    gridTemplateColumns: "1fr",
    gap: 24,
  },
}));

const FlowItem = styled.div<{ now?: boolean }>(({ theme, now }) => ({
  position: "relative",
  paddingTop: 30,
  paddingRight: 28,

  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: 0,
    width: 11,
    height: 11,
    borderRadius: "50%",
    background: now ? theme.color.chip : theme.color.background,
    border: `2px solid ${theme.color.chip}`,
    ...(now && {
      boxShadow: `0 0 0 5px color-mix(in srgb, ${theme.color.chip} 18%, transparent)`,
    }),
  },

  [MOBILE]: {
    paddingTop: 0,
    paddingRight: 0,
    paddingLeft: 24,

    "&::before": {
      top: 4,
    },
  },
}));

const ItemYear = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  color: theme.color.chip,
  fontVariantNumeric: "tabular-nums",
}));

const ItemRole = styled.div(({ theme }) => ({
  fontSize: 15,
  fontWeight: 700,
  color: theme.color.text,
  marginTop: 6,
}));

const ItemDesc = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 3,
  lineHeight: 1.6,
}));

interface FlowEntry {
  year: string;
  role: string;
  desc: string;
  now?: boolean;
}

const pastFlow: FlowEntry[] = [
  {
    year: "2019 — 2020",
    role: "Web Developer",
    desc: "프리랜서 · 쇼핑몰/랜딩 제작",
  },
  {
    year: "2020 — 2021",
    role: "Web Developer",
    desc: "프리랜서 · 커머스 운영 클라이언트",
  },
  {
    year: "2021 — 2022",
    role: "Frontend Developer",
    desc: "XX Studio · React 도입/납품",
  },
  {
    year: "2022 — 2023",
    role: "Frontend Developer",
    desc: "XX Studio · 관리자 웹 템플릿화",
  },
];

const nowFlow: FlowEntry[] = [
  {
    year: "2023 — 2024",
    role: "Frontend Developer",
    desc: "OO Company · 사내 서비스 인수인계",
  },
  {
    year: "2024 — 2025",
    role: "Frontend Developer",
    desc: "OO Company · PG 결제 연동 · 디자인 시스템",
  },
  {
    year: "2025 — 현재",
    role: "Frontend Developer",
    desc: "OO Company · 대시보드 v2 리드",
    now: true,
  },
];

function FlowRow({
  dir,
  cols,
  items,
}: {
  dir: "past" | "now";
  cols: number;
  items: FlowEntry[];
}) {
  return (
    <Flow>
      <FlowLine dir={dir} />
      <FlowItems cols={cols}>
        {items.map((item) => (
          <FlowItem key={item.year} now={item.now}>
            <ItemYear>{item.year}</ItemYear>
            <ItemRole>{item.role}</ItemRole>
            <ItemDesc>{item.desc}</ItemDesc>
          </FlowItem>
        ))}
      </FlowItems>
    </Flow>
  );
}

function ExperienceFlow({ style }: { style?: CSSProperties }) {
  return (
    <Section style={style}>
      <SectionTitle>Experience</SectionTitle>
      <FlowRow dir="past" cols={4} items={pastFlow} />
      <FlowRow dir="now" cols={3} items={nowFlow} />
    </Section>
  );
}

export default memo(ExperienceFlow);
