import { reactNative, typescript, walletconnect } from "../../assets/svgs";

/* ---------- types ---------- */
export interface Screenshot {
  label: string;
  grad: string;
}

export interface InfoItem {
  key: string;
  value: string;
}

export interface ProblemSolution {
  problem: string;
  solution: string;
}

export interface Metric {
  num: string;
  label: string;
}

export interface ProjectDetailPageData {
  period: string;
  title: string;
  lead: string;
  info: InfoItem[];
  overview: string[];
  features: string[];
  problemSolution: ProblemSolution[];
  metrics: Metric[];
  techStack: { name: string; icon?: string }[];
  screenshots: Screenshot[];
  learned: string[];
  demoUrl: string;
  githubUrl: string;
  prevTitle: string;
  nextTitle: string;
}

/* ---------- data ---------- */
export const project: ProjectDetailPageData = {
  period: "2024.06 — 2025.02 · 회사 프로젝트",
  title: "GknotWallet V3",
  lead: "BLE 하드웨어 지갑 연동과 Web3 기능을 전면 재구축한 지갑 앱. 레거시 구조를 걷어내고 인증·결제·지갑 연동을 하나의 파이프라인으로 통합했습니다.",
  info: [
    { key: "Role", value: "Frontend · 모바일 리드" },
    { key: "Team", value: "FE 2 · BE 2 · 디자이너 1" },
    { key: "Contribution", value: "아키텍처 · 지갑 연동 전담" },
  ],
  overview: [
    "기존 지갑 앱은 BLE 연결 안정성 문제와 스파게티 상태 관리로 유지보수가 어려운 상태였습니다. V3에서는 상태 구조를 재설계하고 Web3 연동 레이어를 분리했습니다.",
    "기술 선택의 근거(왜 이 구조인지)와 수치가 있다면 이 문단에 적습니다.",
  ],
  features: [
    "BLE 하드웨어 지갑 페어링·서명 플로우",
    "WalletConnect 기반 dApp 연동",
    "PG 결제 · 본인인증 연동",
    "생체인증 잠금 / 딥링크 라우팅",
  ],
  problemSolution: [
    {
      problem:
        "BLE 연결이 단말별로 불안정 — 재연결 로직이 화면마다 흩어져 있어 원인 추적이 불가능했습니다.",
      solution:
        "연결 상태를 단일 매니저로 통합 — 재시도·타임아웃·해제를 한 곳에서 관리하도록 리팩터링했습니다.",
    },
    {
      problem: "인증 플로우가 앱/지갑별로 중복 — 같은 인증을 세 곳에서 따로 구현.",
      solution:
        "AuthBridge 모듈로 추상화 — 공통 인터페이스로 묶어 신규 지갑 추가가 설정 한 줄로 끝나게 만들었습니다.",
    },
  ],
  metrics: [
    { num: "0.8s", label: "인증 처리 시간" },
    { num: "6종", label: "BLE 단말 지원" },
    { num: "3개사", label: "지갑 연동" },
  ],
  techStack: [
    { name: "React Native", icon: reactNative },
    { name: "TypeScript", icon: typescript },
    { name: "Redux Toolkit" },
    { name: "WalletConnect", icon: walletconnect },
    { name: "BLE" },
  ],
  screenshots: [
    { label: "[ 스크린샷 1 ]", grad: "linear-gradient(135deg,#1e293b,#0f172a)" },
    { label: "[ 스크린샷 2 ]", grad: "linear-gradient(135deg,#3b0764,#1e1b4b)" },
    { label: "[ 스크린샷 3 ]", grad: "linear-gradient(135deg,#052e16,#14532d)" },
    { label: "[ 스크린샷 4 ]", grad: "linear-gradient(135deg,#431407,#7c2d12)" },
  ],
  learned: [
    "하드웨어 연동은 “정상 경로”보다 “예외 경로” 설계가 품질을 가른다는 걸 배웠습니다. 상태 머신으로 연결 흐름을 명시적으로 모델링하는 접근이 이후 다른 프로젝트에도 재사용됐습니다.",
  ],
  demoUrl: "#",
  githubUrl: "#",
  prevTitle: "Shakalaka",
  nextTitle: "AuthBridge",
};
