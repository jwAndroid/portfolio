export interface Step {
  n: string;
  title: string;
  desc: string;
}

export const rows: { cols: 1 | 2 | 3; steps: Step[] }[] = [
  {
    cols: 3,
    steps: [
      { n: "01", title: "문제부터 정의", desc: "왜 필요한지 먼저 묻기" },
      { n: "02", title: "맥락 파악", desc: "사용자·도메인 이해" },
      { n: "03", title: "성공 기준", desc: "평가 기준 합의" },
    ],
  },
  {
    cols: 2,
    steps: [
      {
        n: "04",
        title: "작게 쪼개서 빠르게",
        desc: "동작 단위로 나눠 피드백 주기를 짧게",
      },
      {
        n: "05",
        title: "구조를 단단하게",
        desc: "타입과 테스트로 나중의 나를 돕는 코드",
      },
    ],
  },
  {
    cols: 1,
    steps: [
      {
        n: "06",
        title: "디테일로 마무리",
        desc: "로딩·빈 화면·인터랙션까지 사용자가 닿는 끝을 챙기기",
      },
    ],
  },
];
