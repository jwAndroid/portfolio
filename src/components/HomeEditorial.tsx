import styled from "@emotion/styled";
import { keyframes, useTheme } from "@emotion/react";
import { memo } from "react";

import SelectedProjects from "./SelectedProjects";
import ResumeCard from "./ResumeCard";
import LogoMarquee from "./LogoMarquee";
import { react, reactNative, vercel, android, ios } from "../assets/svgs";

const MOBILE = "@media (max-width: 800px)";

const rise = keyframes`
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
`;

const fade = keyframes`
  to {
    opacity: 1;
  }
`;

const gradShift = keyframes`
  from {
    background-position: 0% 0;
  }
  to {
    background-position: 100% 0;
  }
`;

const Wrap = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  // padding: 40px 32px 0;
  display: flex;
  flex-direction: column;

  ${MOBILE} {
    padding: 60px 20px 0;
  }
`;

const Hero = styled.div`
  padding: 120px 0 80px;

  ${MOBILE} {
    padding: 80px 0 60px;
  }
`;

const Kicker = styled.div`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.chip};
  margin-bottom: 28px;
  opacity: 0;
  animation: ${fade} 0.6s ease 0.05s forwards;
`;

const Title = styled.h1(({ theme }) => ({
  margin: 0,
  fontSize: "clamp(56px, 10vw, 130px)",
  fontWeight: 800,
  letterSpacing: "-0.04em",
  lineHeight: 0.95,
  color: theme.color.text,

  [MOBILE]: {
    fontSize: 52,
  },
}));

const SolidLine = styled.span`
  display: block;
  opacity: 0;
  transform: translateY(60px);
  filter: blur(12px);
  animation: ${rise} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0s forwards;
`;

const OutlineText = styled.span`
  display: block;
  color: transparent;
  -webkit-text-stroke: 1.5px ${({ theme }) => theme.color.textSecondary};
  opacity: 0;
  transform: translateY(60px);
  filter: blur(12px);
  animation: ${rise} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards;
`;

const GradText = styled.span`
  display: block;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.color.primary},
    ${({ theme }) => theme.color.chip},
    ${({ theme }) => theme.color.primary}
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  opacity: 0;
  transform: translateY(60px);
  filter: blur(12px);
  animation:
    ${gradShift} 6s ease-in-out infinite alternate,
    ${rise} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.24s forwards;
`;

const Rule = styled.div(({ theme }) => ({
  height: 1,
  background: `linear-gradient(90deg, ${theme.color.border}, transparent)`,
  margin: "40px 0",
}));

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  padding-bottom: 100px;

  ${MOBILE} {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const SectionNum = styled.div(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.15em",
  color: theme.color.chip,
  marginBottom: 8,
}));

const SectionTitle = styled.h2(({ theme }) => ({
  margin: 0,
  fontSize: 13,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: theme.color.textSecondary,
}));

const AboutText = styled.p(({ theme }) => ({
  margin: "20px 0 0",
  fontSize: 16,
  lineHeight: 1.9,
  color: theme.color.textSecondary,
}));

const CtaButton = styled.a(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  marginTop: 32,
  padding: "13px 26px",
  borderRadius: 12,
  fontSize: 14,
  fontWeight: 600,
  color: "#fff",
  textDecoration: "none",
  border: "1px solid rgba(255,255,255,.28)",
  background: `color-mix(in srgb, ${theme.color.primary} 30%, transparent)`,
  backdropFilter: "blur(16px) saturate(160%)",
  WebkitBackdropFilter: "blur(16px) saturate(160%)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,.3), 0 8px 28px rgba(79,70,229,.28)",
  transition: "transform .2s, box-shadow .2s",

  "&:hover": {
    transform: "translateY(-2px)",
  },
}));

const WorkList = styled.ul`
  margin: 8px 0 0;
  liststyle: "none";
`;

const WorkItem = styled.li(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 0",
  borderBottom: `1px solid ${theme.color.border}`,
  fontSize: 15,
  fontWeight: 600,
  color: theme.color.text,
  cursor: "pointer",
  transition: "color .2s, padding-left .2s",

  "&:last-child": {
    borderBottom: "none",
  },

  "&:hover": {
    color: theme.color.primary,
    paddingLeft: 8,
  },

  "& span:last-child": {
    fontSize: 12,
    color: theme.color.textSecondary,
    fontWeight: 400,
  },
}));

const NowItem = styled.div(({ theme }) => ({
  display: "flex",
  gap: 14,
  padding: "14px 0",
  borderBottom: `1px solid ${theme.color.border}`,
  fontSize: 15,
  lineHeight: 1.6,

  "&:last-child": {
    borderBottom: "none",
  },
}));

const NowTag = styled.span(({ theme }) => ({
  flexShrink: 0,
  width: 76,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: theme.color.chip,
  paddingTop: 3,
}));

const NowDesc = styled.span(({ theme }) => ({
  color: theme.color.textSecondary,

  "& b": {
    color: theme.color.text,
    fontWeight: 600,
  },
}));

const ExpItem = styled.div(({ theme }) => ({
  padding: "16px 0",
  borderBottom: `1px solid ${theme.color.border}`,

  "&:last-child": {
    borderBottom: "none",
  },
}));

const ExpPeriod = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.chip,
  fontWeight: 600,
  letterSpacing: "0.05em",
  marginBottom: 4,
}));

const ExpRole = styled.div(({ theme }) => ({
  fontSize: 15,
  fontWeight: 700,
  color: theme.color.text,
}));

const ExpCo = styled.div(({ theme }) => ({
  fontSize: 13,
  color: theme.color.textSecondary,
  marginTop: 2,
}));

const works = [
  { name: "Mobile Commerce App", stack: "React Native" },
  { name: "Admin Dashboard", stack: "Next.js" },
  { name: "Real-time Chat", stack: "Firebase" },
  { name: "Design System", stack: "TypeScript" },
];

const nowItems = [
  {
    tag: "Working",
    desc: (
      <>
        핀테크 대시보드 — <b>데이터 시각화 모듈</b> 개발 중
      </>
    ),
  },
  {
    tag: "Learning",
    desc: (
      <>
        WebGL / Three.js — <b>인터랙티브 경험</b>을 위한 shader 공부
      </>
    ),
  },
  {
    tag: "Open",
    desc: (
      <>
        프리랜스 · 협업 문의 <b>항상 환영</b>
      </>
    ),
  },
];

const experiences = [
  {
    period: "2023 — 현재",
    role: "Frontend Developer",
    co: "OO Company · 사내 웹/모바일 서비스",
  },
  {
    period: "2021 — 2023",
    role: "Frontend Developer",
    co: "XX Studio · 클라이언트 프로젝트 다수",
  },
  {
    period: "2019 — 2021",
    role: "Web Developer",
    co: "프리랜서 · 쇼핑몰/랜딩 제작",
  },
];

function HomeEditorial() {
  const theme = useTheme();

  return (
    <Wrap>
      <Hero>
        <Kicker>Frontend Engineer</Kicker>
        <Title>
          <SolidLine>CHOI</SolidLine>
          <OutlineText>JIWOONG</OutlineText>
          <GradText>DEVELOPER</GradText>
        </Title>
      </Hero>

      <ResumeCard />

      <LogoMarquee
        rows={[
          {
            id: "row-a",
            logos: [
              { src: react },
              { src: reactNative },
              { src: android },
              { src: ios },
            ],
            speed: 30,
          },
          {
            id: "row-b",
            logos: [{ src: vercel }, { src: theme.image.app_store }],
            speed: 30,
            reverse: true,
          },
        ]}
        ctaLabel="프로젝트 둘러보기"
        ctaHref="/projects"
      />

      <Rule />

      <Columns>
        <div>
          <SectionNum>01</SectionNum>
          <SectionTitle>About</SectionTitle>
          <AboutText>
            사용자가 느끼는 작은 불편까지 코드로 풀어내는 걸 좋아합니다. 단단한
            구조와 섬세한 인터랙션으로 오래 쓰이는 화면을 만듭니다.
          </AboutText>
          <CtaButton href="/projects">프로젝트 둘러보기 →</CtaButton>
        </div>
        <div>
          <SectionNum>02</SectionNum>
          <SectionTitle>Selected Work</SectionTitle>
          <WorkList>
            {works.map((work) => (
              <WorkItem key={work.name}>
                <span>{work.name}</span>
                <span>{work.stack}</span>
              </WorkItem>
            ))}
          </WorkList>
        </div>
      </Columns>

      <Rule />

      <Columns>
        <div>
          <SectionNum>03</SectionNum>
          <SectionTitle>Now</SectionTitle>
          <div style={{ marginTop: 8 }}>
            {nowItems.map((item) => (
              <NowItem key={item.tag}>
                <NowTag>{item.tag}</NowTag>
                <NowDesc>{item.desc}</NowDesc>
              </NowItem>
            ))}
          </div>
        </div>
        <div>
          <SectionNum>04</SectionNum>
          <SectionTitle>Experience</SectionTitle>
          <div style={{ marginTop: 8 }}>
            {experiences.map((exp) => (
              <ExpItem key={exp.period}>
                <ExpPeriod>{exp.period}</ExpPeriod>
                <ExpRole>{exp.role}</ExpRole>
                <ExpCo>{exp.co}</ExpCo>
              </ExpItem>
            ))}
          </div>
        </div>
      </Columns>

      <Rule />

      <SelectedProjects />
    </Wrap>
  );
}

export default memo(HomeEditorial);
