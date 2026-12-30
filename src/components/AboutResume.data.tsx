import type { ReactNode } from "react";

export const metrics = [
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

export const infoRows = [
  { k: "이메일", v: "jwolfe121@gmail.com" },
  { k: "GitHub", v: "github.com/jwAndroid" },
  { k: "나이", v: "31세" },
  { k: "병역", v: "육군 병장 (2020)" },
  { k: "언어", v: "한/영 업무 가능" },
];

export const prefs = [
  {
    k: "희망 직무",
    v: "React Native 모바일 앱 개발 · React/TypeScript 웹 프론트엔드",
  },
  { k: "근무 형태", v: "정규직 · 계약직" },
  { k: "입사 가능일", v: "즉시 가능" },
  { k: "관심 분야", v: "핀테크 · 커머스 · 블록체인" },
  { k: "지역", v: "서울 · 원격 가능" },
];

export const certs = [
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

export interface Career {
  period: string;
  role: string;
  co: string;
  bullets: ReactNode[];
}

export const careers: Career[] = [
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

export const projects = [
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

export const stacks = [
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

export const learnItems = [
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

export const activities = [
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
