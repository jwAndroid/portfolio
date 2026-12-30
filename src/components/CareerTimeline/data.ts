export interface FlowEntry {
  year: string;
  role: string;
  desc: string;
  now?: boolean;
}

export const pastFlow: FlowEntry[] = [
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

export const nowFlow: FlowEntry[] = [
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
