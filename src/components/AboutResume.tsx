import styled from "@emotion/styled";
import { Theme } from "@emotion/react";
import { memo, ReactNode, useState } from "react";

import { image } from "../theme";

const MOBILE = "@media (max-width: 900px)";
const SMALL = "@media (max-width: 640px)";

const muted = (theme: Theme, ratio = 0.6) =>
  `color-mix(in srgb, ${theme.color.textSecondary} ${ratio * 100}%, transparent)`;

const Wrap = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 80px 32px 100px;

  ${MOBILE} {
    padding: 48px 20px 80px;
  }
`;

const PageTitle = styled.h1(({ theme }) => ({
  margin: 0,
  fontSize: 32,
  color: theme.color.text,
}));

const PageSub = styled.p(({ theme }) => ({
  color: theme.color.textSecondary,
  fontSize: 15,
  margin: "8px 0 48px",
}));

const Head = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
  margin-bottom: 44px;
  flex-wrap: wrap;

  ${SMALL} {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
`;

const Photo = styled.div(({ theme }) => ({
  width: 120,
  height: 120,
  borderRadius: 24,
  flexShrink: 0,
  overflow: "hidden",
  background: `linear-gradient(135deg, ${theme.color.primary}, ${theme.color.chip})`,
  boxShadow: "0 16px 40px -12px rgba(79,70,229,.4)",

  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
}));

const Name = styled.h1(({ theme }) => ({
  margin: 0,
  fontSize: "clamp(34px, 4.5vw, 50px)",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  lineHeight: 1.05,
  color: theme.color.text,

  "& .en": {
    fontSize: "0.45em",
    color: muted(theme, 0.7),
    fontWeight: 600,
  },
}));

const Role = styled.div(({ theme }) => ({
  marginTop: 8,
  fontSize: 16,
  color: theme.color.chip,
  fontWeight: 600,
}));

const PdfButton = styled.button(({ theme }) => ({
  marginLeft: "auto",
  alignSelf: "center",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "10px 16px",
  borderRadius: 12,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: "inherit",
  color: theme.color.textSecondary,
  cursor: "pointer",
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  transition: "color .2s, border-color .2s, transform .2s",
  whiteSpace: "nowrap",

  "&:hover": {
    color: theme.color.text,
    borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
    transform: "translateY(-1px)",
  },

  [SMALL]: {
    marginLeft: 0,
    alignSelf: "flex-start",
  },
}));

const Metrics = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 56px;

  ${MOBILE} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Metric = styled.div(({ theme }) => ({
  padding: "26px 24px",
  borderRadius: 18,
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 55%, transparent)`,
  backdropFilter: "blur(14px)",
  position: "relative",
  overflow: "hidden",

  "&::after": {
    content: '""',
    position: "absolute",
    top: "-40%",
    right: "-20%",
    width: 140,
    height: 140,
    borderRadius: "50%",
    background: `radial-gradient(circle, color-mix(in srgb, ${theme.color.primary} 16%, transparent), transparent 70%)`,
  },

  "& .v": {
    fontSize: 38,
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    color: theme.color.text,

    "& em": {
      fontStyle: "normal",
      color: theme.color.chip,
    },
  },

  "& .l": {
    fontSize: 12,
    color: muted(theme, 0.75),
    marginTop: 10,
    letterSpacing: "0.04em",
  },

  "& .s": {
    fontSize: 11,
    color: muted(theme, 0.75),
    marginTop: 4,
  },

  [SMALL]: {
    padding: 20,

    "& .v": {
      fontSize: 30,
    },
  },
}));

const Grid = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 48px;
  align-items: start;

  ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

const Side = styled.aside`
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
  gap: 32px;

  ${MOBILE} {
    position: static;
  }
`;

const InfoRow = styled.div(({ theme }) => ({
  display: "flex",
  gap: 12,
  padding: "14px 0",
  borderBottom: `1px solid ${theme.color.border}`,
  fontSize: 13,

  "&:last-child": {
    borderBottom: 0,
  },

  "& .k": {
    color: muted(theme),
    fontSize: 11,
    letterSpacing: "0.06em",
    paddingTop: 2,
    flexShrink: 0,
    width: 88,
  },

  "& .v": {
    fontWeight: 600,
    fontSize: 13,
    color: theme.color.text,
  },
}));

const MiniTitle = styled.div(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: theme.color.chip,
  marginBottom: 6,
}));

const Cert = styled.div(({ theme }) => ({
  fontSize: 13,
  padding: "13px 0",
  borderBottom: `1px solid ${theme.color.border}`,

  "&:last-child": {
    borderBottom: 0,
  },

  "& .t": {
    fontWeight: 600,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    color: theme.color.text,
  },

  "& .y": {
    fontSize: 11,
    color: muted(theme),
    flexShrink: 0,
  },

  "& .badge": {
    flexShrink: 0,
    fontSize: 10,
    fontWeight: 700,
    padding: "2px 8px",
    borderRadius: 999,
    border: `1px solid ${theme.color.border}`,
    color: muted(theme),

    "&.prog": {
      color: theme.color.chip,
      borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
    },
  },

  "& .d": {
    fontSize: 11,
    color: muted(theme),
    marginTop: 2,
  },
}));

const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: 56px;
  min-width: 0;
`;

const SectionNum = styled.div(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.15em",
  color: theme.color.chip,
  marginBottom: 6,
}));

const SectionTitle = styled.div(({ theme }) => ({
  fontSize: 15,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: `color-mix(in srgb, ${theme.color.chip} 45%, ${theme.color.text})`,
  marginBottom: 20,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",

  "& .count": {
    fontSize: 11,
    color: muted(theme),
    letterSpacing: 0,
  },
}));

const Prose = styled.p(({ theme }) => ({
  fontSize: 15,
  lineHeight: 1.9,
  color: theme.color.textSecondary,
  margin: "20px 0 0",

  "& b": {
    color: theme.color.text,
    fontWeight: 600,
  },
}));

const Quote = styled.p(({ theme }) => ({
  margin: 0,
  borderLeft: `3px solid ${theme.color.chip}`,
  padding: "4px 0 4px 24px",
  fontSize: 17,
  lineHeight: 1.9,
  color: theme.color.text,
  fontWeight: 500,
}));

/* 경력기술서 타임라인 */
const Exp = styled.div(({ theme }) => ({
  position: "relative",
  paddingLeft: 28,

  "&::before": {
    content: '""',
    position: "absolute",
    left: 5,
    top: 8,
    bottom: 8,
    width: 1,
    background: `linear-gradient(${theme.color.border}, transparent)`,
  },
}));

const ExpItem = styled.div`
  position: relative;
`;

const ExpDot = styled.span(({ theme }) => ({
  position: "absolute",
  left: -27,
  top: 22,
  width: 9,
  height: 9,
  borderRadius: "50%",
  background: theme.color.background,
  border: `2px solid ${theme.color.chip}`,
  zIndex: 1,
}));

const ExpHead = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: 14,
  padding: "14px 12px",
  margin: "0 -12px",
  borderRadius: 10,
  cursor: "pointer",
  userSelect: "none",
  transition: "background .2s",

  "&:hover": {
    background: `color-mix(in srgb, ${theme.color.surface} 50%, transparent)`,
  },
}));

const HeadMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
`;

const ExpPeriod = styled.span(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  color: theme.color.chip,
  letterSpacing: "0.05em",
}));

const ExpRole = styled.span(({ theme }) => ({
  fontSize: 16,
  fontWeight: 700,
  color: theme.color.text,
}));

const ExpCo = styled.span(({ theme }) => ({
  fontSize: 13,
  color: muted(theme),
  marginTop: 2,
}));

const Chev = styled.span<{ $open: boolean }>(({ theme }) => ({
  flexShrink: 0,
  marginTop: 4,
  color: muted(theme),
  fontSize: 14,
  transition: "transform .25s",
  transform: ({ $open }) => ($open ? "rotate(180deg)" : "none"),
}));

const ExpBody = styled.ul<{ $open: boolean }>(({ theme, $open }) => ({
  display: $open ? "block" : "none",
  margin: 0,
  padding: "0 12px 24px 0",
  listStyle: "none",
  fontSize: 14,
  color: theme.color.textSecondary,
  lineHeight: 1.7,

  "& li": {
    marginLeft: 18,
    marginBottom: 4,
    paddingLeft: 14,
    position: "relative",

    "&::before": {
      content: '""',
      position: "absolute",
      left: 0,
      top: "0.65em",
      width: 5,
      height: 5,
      borderRadius: "50%",
      background: theme.color.chip,
    },

    "& b": {
      color: theme.color.text,
    },
  },
}));

/* 대표 프로젝트 캐러셀 */
const ProjCarousel = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 4px 0 16px;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const ProjCard = styled.div(({ theme }) => ({
  flex: "0 0 230px",
  scrollSnapAlign: "start",
  padding: "16px 18px",
  borderRadius: 14,
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  transition: "transform .2s, border-color .2s",

  "&:hover": {
    transform: "translateY(-2px)",
    borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
  },

  "& .name": {
    fontSize: 14,
    fontWeight: 700,
    color: theme.color.text,
    marginBottom: 6,
  },

  "& .meta": {
    fontSize: 11,
    color: muted(theme),
    lineHeight: 1.7,
  },
}));

const TitleLink = styled.a(({ theme }) => ({
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: 0,
  textTransform: "none",
  color: theme.color.chip,
  textDecoration: "none",

  "&:hover": {
    textDecoration: "underline",
  },
}));

/* 기술 스택 캐러셀 */
const StackCarousel = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 4px 0 16px;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Stack = styled.div(({ theme }) => ({
  flex: "0 0 240px",
  scrollSnapAlign: "start",
  padding: 18,
  borderRadius: 14,
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,

  "& .cat": {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: theme.color.chip,
    marginBottom: 10,
  },

  "& .items": {
    fontSize: 13,
    color: theme.color.textSecondary,
    lineHeight: 1.8,
  },
}));

/* 학습/예정 리스트 */
const LearnList = styled.div`
  display: flex;
  flex-direction: column;
`;

const LearnItem = styled.div(({ theme }) => ({
  display: "flex",
  gap: 16,
  alignItems: "flex-start",
  padding: "14px 0",
  borderBottom: `1px solid ${theme.color.border}`,

  "&:last-child": {
    borderBottom: 0,
  },
}));

const LearnDot = styled.span<{ $plan?: boolean }>(({ theme, $plan }) => ({
  flexShrink: 0,
  width: 8,
  height: 8,
  borderRadius: "50%",
  marginTop: 6,
  background: $plan ? muted(theme) : theme.color.chip,
  boxShadow: $plan
    ? "none"
    : `0 0 8px color-mix(in srgb, ${theme.color.chip} 60%, transparent)`,
}));

const LearnBody = styled.div`
  flex: 1;
  min-width: 0;
`;

const LearnTitle = styled.div(({ theme }) => ({
  fontSize: 14,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  gap: 10,
  color: theme.color.text,
}));

const Badge = styled.span<{ $plan?: boolean }>(({ theme, $plan }) => ({
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.05em",
  padding: "2px 8px",
  borderRadius: 999,
  border: $plan
    ? `1px solid ${theme.color.border}`
    : `1px solid color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
  color: $plan ? muted(theme) : theme.color.chip,
}));

const LearnDesc = styled.div(({ theme }) => ({
  fontSize: 13,
  color: theme.color.textSecondary,
  lineHeight: 1.6,
  marginTop: 4,

  "& b": {
    color: theme.color.text,
    fontWeight: 600,
  },
}));

/* 활동 */
const ActRow = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  padding: "14px 0",
  borderBottom: `1px solid ${theme.color.border}`,
  fontSize: 14,

  "&:last-child": {
    borderBottom: 0,
  },

  "& .l": {
    color: theme.color.textSecondary,

    "& b": {
      color: theme.color.text,
    },
  },

  "& .r": {
    fontSize: 12,
    color: theme.color.chip,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
}));

/* 데이터 */
const metrics = [
  {
    v: "24",
    suffix: "+",
    label: "완수 프로젝트",
    sub: "웹 · 모바일 · 대시보드",
  },
  {
    v: "3",
    suffix: "개",
    label: "서비스 운영",
    sub: "사내 웹 · 모바일 · 커머스",
  },
  { v: "5", suffix: "년+", label: "개발 경력", sub: "3개사 · 프리랜서 포함" },
  {
    v: "3",
    suffix: "+",
    label: "개발 영역",
    sub: "Web · Mobile · Server/Infra",
  },
];

const infoRows = [
  { k: "이메일", v: "jwolfe121@gmail.com" },
  { k: "GitHub", v: "github.com/jwAndroid" },
  { k: "나이", v: "31세" },
  { k: "병역", v: "육군 병장 (2020)" },
  { k: "언어", v: "한/영 업무 가능" },
];

const prefs = [
  {
    k: "희망 직무",
    v: "React Native 모바일 앱 개발 · React/TypeScript 웹 프론트엔드",
  },
  { k: "근무 형태", v: "정규직 · 계약직" },
  { k: "입사 가능일", v: "즉시 가능" },
  { k: "관심 분야", v: "핀테크 · 커머스 · 블록체인" },
  { k: "지역", v: "서울 · 원격 가능" },
];

const certs = [
  {
    t: "AWS Solutions Architect",
    badge: "예정",
    prog: true,
    d: "2026.06 수료 목표 · 현재 학습 중",
  },
  {
    t: "Advanced TypeScript",
    badge: "진행중",
    prog: true,
    d: "타입 시스템 심화 과정 수강 중",
  },
  { t: "React Native 실전 과정", badge: "수료", y: "2024" },
  { t: "정보처리기사", badge: "보유", y: "2021" },
  { t: "AWS CCP", badge: "보유", y: "2023" },
  { t: "컴퓨터활용능력 2급", badge: "보유", y: "2019" },
];

interface Career {
  period: string;
  role: string;
  co: string;
  bullets: ReactNode[];
}

const careers: Career[] = [
  {
    period: "2023 — 현재 · 2년 10개월",
    role: "Mobile / Frontend Developer",
    co: "핀테크 기업 · 블록체인 지갑 서비스팀",
    bullets: [
      <li key="c1">
        React Native <b>GknotWallet V3</b> 리뉴얼 — BLE 하드웨어 지갑 연동,
        생체/핀 인증, Web3 지갑 기능 전면 재구축
      </li>,
      <li key="c2">
        AsyncStorage → MMKV 스토리지 마이그레이션 설계 — 배포 앱 사용자 데이터
        무손실 이전, 스토어 업데이트 대응
      </li>,
      <li key="c3">
        CodePush OTA 업데이트 파이프라인 도입, TypeScript 전환 및 레거시 모듈
        정리
      </li>,
    ],
  },
  {
    period: "2021 — 2023 · 2년",
    role: "React Native Developer",
    co: "커머스 플랫폼 · RN 앱 개발",
    bullets: [
      <li key="c1">
        RN 커머스 앱 <b>Shakalaka</b> — 아임포트·다날 PG 결제 연동, 휴대폰
        본인인증, 카카오 로그인 구현
      </li>,
      <li key="c2">
        AWS RDS 기반 백엔드 연동, ERD 설계 참여 및 API 명세 관리
      </li>,
      <li key="c3">
        iOS/Android 크로스플랫폼 이슈 대응, 스토어 배포 프로세스 주도
      </li>,
    ],
  },
  {
    period: "2019 — 2021 · 2년",
    role: "Web Developer",
    co: "프리랜서 · 쇼핑몰/랜딩 제작",
    bullets: [
      <li key="c1">
        중소 브랜드 쇼핑몰 <b>10+</b> 구축 — 반응형/결제/관리자 페이지 풀스택
      </li>,
      <li key="c2">
        워드프레스 커스텀 테마 → 정적 사이트 전환으로 유지비 절감
      </li>,
    ],
  },
  {
    period: "2018 — 2019 · 1년",
    role: "Intern → Junior",
    co: "YY Labs · 사내 어드민/유지보수",
    bullets: [
      <li key="c1">사내 어드민 페이지 유지보수 및 신규 기능 개발</li>,
      <li key="c2">코드 리뷰 문화 도입 참여, Git workflow 정착</li>,
    ],
  },
  {
    period: "2017 — 2018 · 1년",
    role: "Freelance",
    co: "개인 의뢰 · 랜딩/소개 사이트",
    bullets: [<li key="c1">스타트업 초기 랜딩 페이지 및 소개 사이트 제작</li>],
  },
];

const projects = [
  {
    name: "GknotWallet V3",
    meta: "React Native · Web3 지갑 · BLE 연동 · 스토어 배포",
  },
  { name: "Shakalaka", meta: "React Native · PG 결제/본인인증 · 커머스 앱" },
  { name: "AuthBridge", meta: "인증 연동 모듈 · 지갑/앱 간 인증 브릿지" },
  { name: "eTunnel Module", meta: "네이티브 터널링 · 보안 통신 모듈" },
  { name: "WalletConnect 연동", meta: "Web3 지갑 연결 표준 프로토콜 적용" },
  { name: "CES 데모 플랫폼", meta: "전시회용 데모 · RN/웹 하이브리드" },
  { name: "일본 행사 데모앱", meta: "해외 이벤트용 · 다국어 대응" },
  { name: "QR 인증 연동", meta: "QR 스캐너 · 인증 플로우 통합" },
  { name: "Admin Dashboard", meta: "React · 데이터 시각화 · 사내 운영" },
  { name: "Portfolio Site", meta: "React · 이 사이트 · 지속 업데이트" },
];

const stacks = [
  { cat: "Language", items: "TypeScript · JavaScript · HTML/CSS" },
  { cat: "Framework", items: "React · Next.js · React Native · Redux" },
  { cat: "Styling", items: "Emotion · Tailwind · SCSS" },
  { cat: "Platform", items: "AWS (RDS/S3) · Firebase · Docker" },
  {
    cat: "Domain",
    items: "PG결제(아임포트/다날) · 본인인증 · BLE · Web3/WalletConnect",
  },
  { cat: "Tools", items: "Git · Figma · Storybook · CodePush · Jest" },
  { cat: "Learning", items: "WebGL/Three.js · GraphQL · Rust/WASM" },
];

const learnItems = [
  {
    plan: false,
    title: "WebGL / Three.js",
    badge: "진행중",
    desc: (
      <>
        인터랙티브 경험을 위한 shader와 3D 렌더링 — 개인 프로젝트{" "}
        <b>&ldquo;Interactive Hero&rdquo;</b> 실험 중
      </>
    ),
  },
  {
    plan: false,
    title: "시스템 디자인 심화",
    badge: "진행중",
    desc: (
      <>대규모 트래픽 대응 아키텍처 — 캐싱 전략, 엣지 컴퓨팅 개념 정리 중</>
    ),
  },
  {
    plan: true,
    title: "Solidity / 스마트컨트랙트",
    badge: "예정",
    desc: (
      <>지갑 서비스의 블록체인 레이어 이해를 위해 컨트랙트 기초 학습 예정</>
    ),
  },
  {
    plan: true,
    title: "LLM API 연동",
    badge: "예정",
    desc: <>AI 기반 검색/요약 기능을 포트폴리오에 실험할 계획</>,
  },
  {
    plan: true,
    title: "GraphQL",
    badge: "예정",
    desc: <>REST 다음 단계로 스키마 설계와 Apollo 생태계 학습 예정</>,
  },
];

const activities = [
  {
    l: <>GitHub — 개인 프로젝트 및 포트폴리오 코드 공개</>,
    r: "github.com/jwAndroid",
  },
  {
    l: (
      <>
        블로그 — Velog/Tistory 기술 글 <b>30편+</b> 발행
      </>
    ),
    r: "꾸준한 학습 기록",
  },
  {
    l: (
      <>
        커뮤니티 — 교내 해커톤 <b>대상</b> (2022), 스터디 운영
      </>
    ),
    r: "지식 공유",
  },
  {
    l: (
      <>
        개인 프로젝트 — 유틸/실험 라이브러리 <b>3개</b> 공개
      </>
    ),
    r: "github 공개",
  },
];

function AboutResume() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Wrap>
      <PageTitle>About</PageTitle>
      <PageSub>경력과 프로젝트를 정리한 이력서</PageSub>

      <Head>
        <Photo>
          <img src={image.profile} alt="프로필" />
        </Photo>
        <div>
          <Name>
            최지웅 <span className="en">Jiwoong Choi</span>
          </Name>
          <Role>Mobile / Frontend Developer · 5년차</Role>
        </div>
        <PdfButton type="button">이력서 PDF 다운로드 ↓</PdfButton>
      </Head>

      <Metrics>
        {metrics.map((m) => (
          <Metric key={m.label}>
            <div className="v">
              <em>{m.v}</em>
              {m.suffix}
            </div>
            <div className="l">{m.label}</div>
            <div className="s">{m.sub}</div>
          </Metric>
        ))}
      </Metrics>

      <Grid>
        <Side>
          <div>
            <MiniTitle>Info</MiniTitle>
            {infoRows.map((row) => (
              <InfoRow key={row.k}>
                <span className="k">{row.k}</span>
                <span className="v">{row.v}</span>
              </InfoRow>
            ))}
          </div>
          <div>
            <MiniTitle>Preference</MiniTitle>
            {prefs.map((row) => (
              <InfoRow key={row.k}>
                <span className="k">{row.k}</span>
                <span className="v">{row.v}</span>
              </InfoRow>
            ))}
          </div>
          <div>
            <MiniTitle>Licenses &amp; Certifications</MiniTitle>
            {certs.map((cert) => (
              <Cert key={cert.t}>
                <div className="t">
                  <span>{cert.t}</span>
                  <span className={cert.prog ? "badge prog" : "badge"}>
                    {cert.badge}
                  </span>
                </div>
                {cert.d ? (
                  <div className="d">{cert.d}</div>
                ) : (
                  <div className="y">{cert.y}</div>
                )}
              </Cert>
            ))}
          </div>
        </Side>

        <Main>
          <section>
            <SectionNum>01</SectionNum>
            <SectionTitle>자기소개서</SectionTitle>
            <Quote>
              &ldquo;사용자가 느끼는 작은 불편까지 코드로 풀어내는
              개발자입니다.&rdquo;
            </Quote>
            <Prose>
              웹 프론트엔드와 <b>React Native 모바일 앱</b>을 넘나들며{" "}
              <b>24개 이상의 프로젝트</b>를 완수했습니다. 블록체인 지갑, PG
              결제, 본인인증 등 <b>핀테크 도메인</b>에서 실제 서비스 운영 경험이
              있으며, 단순히 화면을 구현하는 것을 넘어{" "}
              <b>왜 이 기능이 필요한지</b>부터 질문하고 사용자 흐름을 먼저
              설계합니다. 레거시 앱의 스토리지 마이그레이션, 인증 플로우
              재구축처럼{" "}
              <b>&ldquo;기존 서비스를 망가뜨리지 않고 개선하는 작업&rdquo;</b>에
              강합니다. 개인 프로젝트와 기술 블로그로 React/TypeScript 생태계를
              꾸준히 학습하고 있습니다. 항상 &ldquo;이 코드가 1년 뒤에도
              읽히는가&rdquo;를 기준으로 일해왔으며, 보안이 중요한 도메인에서
              데이터 무결성과 사용자 경험의 균형을 고민합니다.
            </Prose>
          </section>

          <section>
            <SectionNum>02</SectionNum>
            <SectionTitle>How I Work</SectionTitle>
            <Quote>
              &ldquo;만들어달라는 것을 만드는 게 아니라, 필요한 것을
              만듭니다.&rdquo;
            </Quote>
            <Prose>
              일을 시작할 때 <b>왜 필요한지부터 묻습니다.</b> 문제의 배경을
              이해하면 더 작은 범위로 더 큰 효과를 내는 방법이 보이고,
              불필요한 화면을 만들지 않게 됩니다.
            </Prose>
            <Prose>
              그 다음은 <b>작게 쪼개서 빠르게</b> 만듭니다. 동작하는 단위로
              나누고 피드백 주기를 짧게 가져갑니다. 방향이 틀어져도 금방
              돌아올 수 있으니까요.
            </Prose>
            <Prose>
              코드는 <b>나중의 나를 돕도록</b> 씁니다. 타입과 테스트가 속도를
              늦추는 게 아니라 오히려 지켜줍니다. 마지막으로 로딩, 빈 화면,
              인터랙션 같은 <b>디테일의 끝</b>까지 챙깁니다.
            </Prose>
          </section>

          <section>
            <SectionNum>03</SectionNum>
            <SectionTitle>
              대표 프로젝트{" "}
              <TitleLink href="/projects">전체 프로젝트 보기</TitleLink>
            </SectionTitle>
            <ProjCarousel>
              {projects.map((p) => (
                <ProjCard key={p.name}>
                  <div className="name">{p.name}</div>
                  <div className="meta">{p.meta}</div>
                </ProjCard>
              ))}
            </ProjCarousel>
          </section>

          <section>
            <SectionNum>04</SectionNum>
            <SectionTitle>
              경력기술서{" "}
              <span className="count">총 {careers.length}개 경력</span>
            </SectionTitle>
            <Exp>
              {careers.map((career, i) => (
                <ExpItem key={career.period}>
                  <ExpDot />
                  <ExpHead
                    onClick={() => setOpenIndex(i === openIndex ? -1 : i)}
                  >
                    <HeadMain>
                      <ExpPeriod>{career.period}</ExpPeriod>
                      <ExpRole>{career.role}</ExpRole>
                      <ExpCo>{career.co}</ExpCo>
                    </HeadMain>
                    <Chev $open={i === openIndex}>▾</Chev>
                  </ExpHead>
                  <ExpBody $open={i === openIndex}>{career.bullets}</ExpBody>
                </ExpItem>
              ))}
            </Exp>
          </section>

          <section>
            <SectionNum>05</SectionNum>
            <SectionTitle>기술 스택</SectionTitle>
            <StackCarousel>
              {stacks.map((s) => (
                <Stack key={s.cat}>
                  <div className="cat">{s.cat}</div>
                  <div className="items">{s.items}</div>
                </Stack>
              ))}
            </StackCarousel>
          </section>

          <section>
            <SectionNum>06</SectionNum>
            <SectionTitle>
              학습 중{" "}
              <span className="count">
                진행{learnItems.filter((i) => !i.plan).length} · 예정{" "}
                {learnItems.filter((i) => i.plan).length}
              </span>
            </SectionTitle>
            <LearnList>
              {learnItems.map((item) => (
                <LearnItem key={item.title}>
                  <LearnDot $plan={item.plan} />
                  <LearnBody>
                    <LearnTitle>
                      {item.title} <Badge $plan={item.plan}>{item.badge}</Badge>
                    </LearnTitle>
                    <LearnDesc>{item.desc}</LearnDesc>
                  </LearnBody>
                </LearnItem>
              ))}
            </LearnList>
          </section>

          <section>
            <SectionNum>07</SectionNum>
            <SectionTitle>개인 프로젝트</SectionTitle>
            <div>
              {activities.map((a) => (
                <ActRow key={a.r}>
                  <span className="l">{a.l}</span>
                  <span className="r">{a.r}</span>
                </ActRow>
              ))}
            </div>
          </section>
        </Main>
      </Grid>
    </Wrap>
  );
}

export default memo(AboutResume);
