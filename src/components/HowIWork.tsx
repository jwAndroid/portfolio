import styled from "@emotion/styled";
import { Fragment, memo } from "react";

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

const Pyramid = styled.div`
  margin-top: 44px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Row = styled.div<{ cols: 1 | 2 | 3 }>(({ cols }) => ({
  display: "grid",
  gap: 14,
  gridTemplateColumns: `repeat(${cols}, 1fr)`,
  ...(cols === 2 && { padding: "0 16.5%" }),
  ...(cols === 1 && { padding: "0 33.5%" }),

  [MOBILE]: {
    gridTemplateColumns: "1fr",
    padding: 0,
  },
}));

const Arrow = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  margin: "-6px 0",

  "&::before": {
    content: '"▽"',
    color: theme.color.chip,
    fontSize: 13,
  },

  [MOBILE]: {
    margin: "-2px 0",
  },
}));

const Card = styled.div<{ apex?: boolean }>(({ theme, apex }) => ({
  border: `1px solid ${
    apex
      ? `color-mix(in srgb, ${theme.color.chip} 50%, transparent)`
      : theme.color.border
  }`,
  borderRadius: 14,
  padding: "16px 20px",
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  textAlign: "center",
}));

const CardNum = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 800,
  color: theme.color.chip,
  fontVariantNumeric: "tabular-nums",
}));

const CardTitle = styled.div(({ theme }) => ({
  fontSize: 15,
  fontWeight: 700,
  color: theme.color.text,
  marginTop: 5,
}));

const CardDesc = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 3,
  lineHeight: 1.6,
}));

interface Step {
  n: string;
  title: string;
  desc: string;
}

const rows: { cols: 1 | 2 | 3; steps: Step[] }[] = [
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

function HowIWork() {
  return (
    <Section>
      <SectionTitle>How I Work</SectionTitle>
      <Pyramid>
        {rows.map((row, i) => (
          <Fragment key={row.cols}>
            {i > 0 && <Arrow />}
            <Row cols={row.cols}>
              {row.steps.map((step) => (
                <Card key={step.n} apex={row.cols === 1}>
                  <CardNum>{step.n}</CardNum>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDesc>{step.desc}</CardDesc>
                </Card>
              ))}
            </Row>
          </Fragment>
        ))}
      </Pyramid>
    </Section>
  );
}

export default memo(HowIWork);
