import styled from "@emotion/styled";
import { keyframes, useTheme } from "@emotion/react";
import { memo } from "react";
import { Link } from "react-router-dom";

import {
  android,
  ios,
  nextjs,
  nodejs,
  react,
  reactNative,
  rust,
  stripe,
  threejs,
  typescript,
  walletconnect,
  webgl,
} from "../assets/svgs";

import ContactCta from "./ContactCta";
import ExperienceFlow from "./ExperienceFlow";
import FeaturedProjects from "./FeaturedProjects";
import HowIWork from "./HowIWork";
import ResumeCard from "./ResumeCard";
import TechTicker from "./TechTicker";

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
  max-width: 1280px;
  margin: 0 auto;
  // padding: 40px 32px 0;
  display: flex;
  flex-direction: column;

  ${MOBILE} {
    padding: 60px 20px 0;
  }
`;

const glowDrift = keyframes`
  from {
    transform: translate3d(-2%, -1%, 0) scale(1);
  }
  to {
    transform: translate3d(2%, 2%, 0) scale(1.06);
  }
`;

const Hero = styled.div`
  position: relative;
  isolation: isolate;
  padding: 80px 0 80px;
  cursor: default;
  user-select: none;
  caret-color: transparent;

  ${MOBILE} {
    padding: 48px 0 60px;
  }
`;

const HeroGlow = styled.div(({ theme }) => ({
  position: "absolute",
  inset: "-40px -60px",
  zIndex: -1,
  pointerEvents: "none",
  background: `
    radial-gradient(38% 55% at 18% 42%, color-mix(in srgb, ${theme.color.chip} 30%, transparent), transparent),
    radial-gradient(34% 50% at 52% 62%, color-mix(in srgb, ${theme.color.primary} 34%, transparent), transparent),
    radial-gradient(26% 42% at 82% 28%, color-mix(in srgb, ${theme.color.chip} 18%, transparent), transparent)
  `,
  filter: "blur(32px)",
  opacity: 0,
  willChange: "transform",
  animation: `${fade} 1.2s ease 0.3s forwards, ${glowDrift} 16s ease-in-out infinite alternate`,

  [MOBILE]: {
    inset: "-20px -30px",
    filter: "blur(22px)",
  },
}));

const Kicker = styled.div`
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.chip};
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
  margin: "24px 0",
}));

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

const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ViewAll = styled(Link)(({ theme }) => ({
  fontSize: 12,
  fontWeight: 600,
  color: theme.color.textSecondary,
  textDecoration: "none",
  transition: "color 0.2s",

  "&:hover": {
    color: theme.color.chip,
  },
}));

const BioSection = styled.section`
  position: relative;
  isolation: isolate;
  padding: 96px 0;
`;

const BioGlow = styled.div(({ theme }) => ({
  position: "absolute",
  inset: 0,
  zIndex: 0,
  pointerEvents: "none",
  background: `linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, ${theme.color.chip} 14%, transparent) 30%,
    color-mix(in srgb, ${theme.color.primary} 14%, transparent) 70%,
    transparent
  )`,
  filter: "blur(40px)",
}));

const BioText = styled.p(({ theme }) => ({
  position: "relative",
  zIndex: 1,
  margin: "20px auto 0",
  fontSize: "clamp(24px, 3.4vw, 34px)",
  fontWeight: 700,
  lineHeight: 1.55,
  letterSpacing: "-0.03em",
  maxWidth: 1020,
  textAlign: "center",
  color: theme.color.text,

  "& em": {
    fontStyle: "normal",
    background: `linear-gradient(90deg, ${theme.color.chip}, ${theme.color.primary})`,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  },
}));

const LearnChips = styled.div`
  margin-top: 20px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-content: flex-start;
`;

const LearnChip = styled.span(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  fontSize: 13,
  fontWeight: 600,
  color: theme.color.textSecondary,
  border: `1px solid ${theme.color.border}`,
  borderRadius: 999,
  padding: "8px 16px",
  transition: "border-color 0.2s, transform 0.2s",

  "&:hover": {
    borderColor: `color-mix(in srgb, ${theme.color.chip} 60%, transparent)`,
    transform: "translateY(-2px)",
  },

  "& b": {
    color: theme.color.text,
    fontWeight: 700,
  },
}));

const LearnIcon = styled.img`
  width: 15px;
  height: 15px;
  display: block;
`;

const SkillGrid = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled.div(({ theme }) => ({
  border: `1px solid ${theme.color.border}`,
  borderRadius: 14,
  padding: "20px 22px",
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  transition: "border-color 0.2s",

  "&:hover": {
    borderColor: `color-mix(in srgb, ${theme.color.chip} 35%, transparent)`,
  },
}));

const SkillCat = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 800,
  color: theme.color.chip,
  letterSpacing: "0.1em",
  marginBottom: 14,
}));

const IconRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const IconCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 56px;
`;

const IconImg = styled.img`
  width: 26px;
  height: 26px;
`;

const IconLabel = styled.span(({ theme }) => ({
  fontSize: 10,
  color: theme.color.textSecondary,
  textAlign: "center",
}));

const SkillDescWrap = styled.div`
  margin-top: 14px;
  padding: 0 4px;
`;

const SkillDescTitle = styled.div(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  color: theme.color.text,
}));

const SkillDescText = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 3,
  lineHeight: 1.6,
}));

const learningItems = [
  { name: "WebGL", desc: "shader", icon: webgl },
  { name: "Three.js", desc: "인터랙션", icon: threejs },
  { name: "Rust", desc: "wasm 입문", icon: rust },
];

const skills = [
  {
    cat: "MOBILE",
    title: "앱 출시 · 운영",
    desc: "React Native로 커머스·채팅 앱을 만들고 스토어 운영까지",
    icons: [
      { icon: reactNative, label: "RN" },
      { icon: android, label: "Android" },
      { icon: ios, label: "iOS" },
    ],
  },
  {
    cat: "FRONTEND",
    title: "SPA · SSR 웹",
    desc: "React/Next.js 기반 대시보드·어드민·서비스 화면",
    icons: [
      { icon: react, label: "React" },
      { icon: nextjs, label: "Next.js", invertOnLight: true },
      { icon: typescript, label: "TS" },
    ],
  },
  {
    cat: "BACKEND",
    title: "API · 결제 연동",
    desc: "Node/Firebase 기반 API와 PG 결제 플로우",
    icons: [
      { icon: nodejs, label: "Node" },
      { icon: stripe, label: "PG" },
      { icon: walletconnect, label: "Wallet" },
    ],
  },
];

function HomeEditorial() {
  const theme = useTheme();
  const isLight = theme.color.background === "#FFFFFF";

  return (
    <Wrap>
      <Hero>
        <HeroGlow />
        <Kicker>PORTFOLIO</Kicker>
        <Title>
          <SolidLine>CHOI</SolidLine>
          <OutlineText>JIWOONG</OutlineText>
          <GradText>DEVELOPER</GradText>
        </Title>
      </Hero>

      <ResumeCard />

      <TechTicker ctaLabel="" ctaHref="/projects" />

      <Rule />

      <BioSection>
        <BioGlow />
        <BioText>
          작은 불편까지 코드로 풀어내는 <em>풀스택 개발자</em>입니다.
          커머스·핀테크 도메인에서 모바일과 웹을 오가며,{" "}
          <em>오래 쓰이는 화면</em>을 만들어왔습니다.
        </BioText>
      </BioSection>

      <ExperienceFlow style={{ paddingTop: 0 }} />

      <Rule style={{ margin: 0 }} />

      <Section>
        <SectionHead>
          <SectionTitle>Core Skills</SectionTitle>
          <ViewAll to="/about">View all →</ViewAll>
        </SectionHead>
        <SkillGrid>
          {skills.map((skill) => (
            <div key={skill.cat}>
              <SkillCard>
                <SkillCat>{skill.cat}</SkillCat>
                <IconRow>
                  {skill.icons.map((s) => (
                    <IconCell key={s.label}>
                      <IconImg
                        src={s.icon}
                        alt={s.label}
                        style={
                          s.invertOnLight && isLight
                            ? { filter: "invert(1)" }
                            : undefined
                        }
                      />
                      <IconLabel>{s.label}</IconLabel>
                    </IconCell>
                  ))}
                </IconRow>
              </SkillCard>
              <SkillDescWrap>
                <SkillDescTitle>{skill.title}</SkillDescTitle>
                <SkillDescText>{skill.desc}</SkillDescText>
              </SkillDescWrap>
            </div>
          ))}
        </SkillGrid>
      </Section>

      <Rule style={{ margin: 0 }} />

      <Section>
        <SectionTitle>Learning Now</SectionTitle>
        <LearnChips>
          {learningItems.map((item) => (
            <LearnChip key={item.name}>
              <LearnIcon
                src={item.icon}
                alt=""
                style={isLight ? undefined : { filter: "invert(1)" }}
              />
              <b>{item.name}</b> · {item.desc}
            </LearnChip>
          ))}
        </LearnChips>
      </Section>

      <Rule style={{ margin: 0 }} />

      <HowIWork />

      <Rule />

      <FeaturedProjects />

      <Rule />

      <ContactCta />
    </Wrap>
  );
}

export default memo(HomeEditorial);
