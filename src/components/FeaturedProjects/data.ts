export type ProjectItem = {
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

export const defaultProjects: ProjectItem[] = [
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
