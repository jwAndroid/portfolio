import type { FeaturedData, Project } from "./types";

export const featured: FeaturedData = {
  title: "GknotWallet V3",
  desc: "BLE 하드웨어 지갑 연동과 Web3 기능을 전면 재구축한 지갑 앱",
  grad: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #0D9488 100%)",
  chips: ["React Native", "TypeScript", "Web3"],
};

export const defaultDesc = "간단한 한 줄 소개가 들어가는 자리입니다.";

export const workProjects: Project[] = [
  {
    title: "Shakalaka",
    desc: "아임포트·다날 PG 결제, 본인인증, 카카오 로그인을 구현한 커머스 앱",
    grad: "linear-gradient(135deg,#0c4a6e,#082f49)",
    color: "#7dd3fc",
    chips: ["React Native", "PG"],
  },
  {
    title: "Admin Dashboard",
    desc: "React 기반 사내 데이터 시각화 대시보드",
    grad: "linear-gradient(135deg,#7c2d12,#431407)",
    color: "#fdba74",
    chips: ["React"],
  },
  {
    title: "AuthBridge",
    desc: "지갑/앱 간 인증 연동 모듈",
    grad: "linear-gradient(135deg,#14532d,#052e16)",
    color: "#86efac",
    chips: ["RN"],
  },
  {
    title: "CES 데모 플랫폼",
    desc: "전시회용 RN/웹 하이브리드 데모",
    grad: "linear-gradient(135deg,#4a044e,#1e1b4b)",
    color: "#f0abfc",
    chips: ["RN", "Web"],
  },
];

export const sideProjects: Project[] = [
  {
    title: "Portfolio Site",
    desc: "이 사이트 · React + Emotion 포트폴리오, 지속 업데이트 중",
    grad: "linear-gradient(135deg,#334155,#0f172a)",
    color: "#94a3b8",
    chips: ["React", "Emotion"],
  },
  {
    title: "Interactive Hero",
    desc: "WebGL/Three.js 인터랙티브 히어로 실험 · 진행 중",
    grad: "linear-gradient(135deg,#083344,#164e63)",
    color: "#67e8f9",
    chips: ["WebGL", "Three.js", "WIP"],
  },
];

export const activities = [
  {
    icon: "⑃",
    label: "유틸/실험 라이브러리",
    desc: "GitHub 공개 패키지 · 유틸리티 3개",
    right: "github.com/jwAndroid →",
  },
  {
    icon: "✎",
    label: "기술 블로그 30편+",
    desc: "Velog/Tistory 학습 기록",
    right: "블로그 보기 →",
  },
  {
    icon: "⑃",
    label: "오픈소스 기여",
    desc: "문서 수정 · 이슈 리포트",
    right: "github →",
  },
];

/* ---------- theme & global ---------- */
export const detailPath = (name: string) =>
  `/projects/detail/${encodeURIComponent(name)}`;
