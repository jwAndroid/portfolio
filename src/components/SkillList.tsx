import { memo, useState } from "react";
import styled from "@emotion/styled";
import { useTheme } from "@emotion/react";
import {
  android,
  aws,
  docker,
  figma,
  firebase,
  flutter,
  git,
  graphql,
  ios,
  javascript,
  jest,
  kotlin,
  nextjs,
  nodejs,
  postgresql,
  react,
  reactNative,
  redux,
  tailwind,
  typescript,
  vercel,
  vscode,
} from "../assets/svgs";

/* ---------- types ---------- */
type Level = "Beginner" | "Intermediate" | "Advanced";
type Context = "실무" | "사이드" | "학습 중";
type Category = "mobile" | "frontend" | "backend" | "tools";

interface Skill {
  name: string;
  icon: string;
  invertOnDark?: boolean;
  category: Category;
  context: Context;
  level: Level;
  score: 1 | 2 | 3 | 4 | 5;
  main?: boolean;
  related?: string;
}

/* ---------- data ---------- */
const categories: { id: Category; title: string }[] = [
  { id: "mobile", title: "Mobile" },
  { id: "frontend", title: "Frontend" },
  { id: "backend", title: "Backend & Infra" },
  { id: "tools", title: "Tools & Workflow" },
];

const skills: Skill[] = [
  // Mobile
  {
    name: "React Native",
    icon: reactNative,
    category: "mobile",
    context: "실무",
    level: "Advanced",
    score: 5,
    main: true,
    related: "GknotWallet V3 · Shakalaka",
  },
  {
    name: "Flutter",
    icon: flutter,
    category: "mobile",
    context: "사이드",
    level: "Advanced",
    score: 4,
  },
  {
    name: "Android",
    icon: android,
    category: "mobile",
    context: "실무",
    level: "Advanced",
    score: 4,
  },
  {
    name: "iOS",
    icon: ios,
    invertOnDark: true,
    category: "mobile",
    context: "실무",
    level: "Advanced",
    score: 4,
  },
  {
    name: "Kotlin",
    icon: kotlin,
    category: "mobile",
    context: "학습 중",
    level: "Intermediate",
    score: 3,
  },
  // Frontend
  {
    name: "React",
    icon: react,
    category: "frontend",
    context: "실무",
    level: "Advanced",
    score: 5,
    main: true,
    related: "Admin Dashboard · Portfolio",
  },
  {
    name: "TypeScript",
    icon: typescript,
    category: "frontend",
    context: "실무",
    level: "Advanced",
    score: 5,
    main: true,
    related: "전체 프로젝트",
  },
  {
    name: "Next.js",
    icon: nextjs,
    invertOnDark: true,
    category: "frontend",
    context: "실무",
    level: "Intermediate",
    score: 3,
    main: true,
    related: "Portfolio Site",
  },
  {
    name: "JavaScript",
    icon: javascript,
    category: "frontend",
    context: "실무",
    level: "Advanced",
    score: 4,
  },
  {
    name: "CSS / Tailwind",
    icon: tailwind,
    category: "frontend",
    context: "실무",
    level: "Intermediate",
    score: 3,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
    category: "frontend",
    context: "실무",
    level: "Advanced",
    score: 4,
  },
  {
    name: "Jest",
    icon: jest,
    category: "frontend",
    context: "학습 중",
    level: "Beginner",
    score: 1,
  },
  // Backend & Infra
  {
    name: "Firebase",
    icon: firebase,
    category: "backend",
    context: "실무",
    level: "Intermediate",
    score: 3,
  },
  {
    name: "Node.js",
    icon: nodejs,
    category: "backend",
    context: "실무",
    level: "Intermediate",
    score: 3,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
    category: "backend",
    context: "사이드",
    level: "Intermediate",
    score: 3,
  },
  {
    name: "Docker",
    icon: docker,
    category: "backend",
    context: "학습 중",
    level: "Beginner",
    score: 2,
  },
  {
    name: "AWS",
    icon: aws,
    invertOnDark: true,
    category: "backend",
    context: "실무",
    level: "Intermediate",
    score: 3,
  },
  {
    name: "Vercel",
    icon: vercel,
    invertOnDark: true,
    category: "backend",
    context: "사이드",
    level: "Intermediate",
    score: 3,
  },
  // Tools & Workflow
  {
    name: "Git / GitHub",
    icon: git,
    category: "tools",
    context: "실무",
    level: "Advanced",
    score: 4,
  },
  {
    name: "Figma",
    icon: figma,
    category: "tools",
    context: "실무",
    level: "Intermediate",
    score: 3,
  },
  {
    name: "VS Code",
    icon: vscode,
    category: "tools",
    context: "실무",
    level: "Advanced",
    score: 4,
  },
  {
    name: "GraphQL",
    icon: graphql,
    category: "tools",
    context: "사이드",
    level: "Intermediate",
    score: 3,
  },
];

const dotSteps = [1, 2, 3, 4, 5];

/* ---------- styles ---------- */
const mobile = "@media (max-width: 800px)";

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 32px 100px;

  ${mobile} {
    padding: 48px 20px 80px;
  }
`;

const Header = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;
  flex-wrap: wrap;
`;

const Title = styled.h1`
  font-size: 32px;
  margin: 0;
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  margin: 8px 0 0;
`;

const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
`;

const LegendItem = styled.span`
  display: flex;
  align-items: center;
  gap: 7px;
`;

const Tabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 36px;
  flex-wrap: wrap;
`;

const Tab = styled.button<{ active: boolean }>`
  font-size: 13px;
  font-weight: 600;
  padding: 8px 18px;
  border-radius: 999px;
  border: 1px solid
    ${({ theme, active }) => (active ? theme.color.chip : theme.color.border)};
  background: ${({ theme, active }) =>
    active ? theme.color.chip : "transparent"};
  color: ${({ theme, active }) =>
    active ? theme.color.background : theme.color.textSecondary};
  cursor: pointer;
  transition:
    color 0.2s,
    border-color 0.2s,
    background 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.color.chip};
    color: ${({ theme, active }) =>
      active ? theme.color.background : theme.color.text};
  }
`;

const Learning = styled.div`
  margin-top: 56px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  background: ${({ theme }) => `${theme.color.chip}08`};

  ${mobile} {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

const LearningTag = styled.span`
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.chip};
  flex-shrink: 0;
`;

const LearningNames = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.color.textSecondary};

  b {
    color: ${({ theme }) => theme.color.text};
    font-weight: 600;
  }
`;

const Section = styled.section``;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.chip};
  margin: 48px 0 20px;

  &:first-of-type {
    margin-top: 0;
  }

  &::before {
    content: "";
    width: 28px;
    height: 1px;
    background: ${({ theme }) => theme.color.chip};
  }

  span {
    color: ${({ theme }) => theme.color.textSecondary};
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
    font-size: 12px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div<{ main?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid
    ${({ theme, main }) => (main ? theme.color.chip : theme.color.border)};
  border-radius: 16px;
  transition:
    transform 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.color.chip};
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
  }
`;

const MainTag = styled.span`
  position: absolute;
  top: -9px;
  right: 14px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: ${({ theme }) => theme.color.chip};
  color: ${({ theme }) => theme.color.background};
  border-radius: 999px;
  padding: 3px 10px;
  box-shadow: 0 0 14px ${({ theme }) => `${theme.color.chip}73`};
`;

const IconBox = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 11px;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.color.border};
  background: ${({ theme }) => theme.color.background};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 26px;
    height: 26px;
  }
`;

const Name = styled.div`
  font-size: 15px;
  font-weight: 700;
`;

const ContextTag = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-top: 3px;
`;

const Related = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-top: 6px;
  line-height: 1.5;
`;

const ScoreCol = styled.span`
  margin-left: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
`;

const Dots = styled.span`
  display: flex;
  gap: 4px;
`;

const Dot = styled.i<{ active: boolean }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ active, theme }) =>
    active ? theme.color.chip : theme.color.border};
`;

const LevelText = styled.span`
  font-size: 10px;
  color: ${({ theme }) => theme.color.textSecondary};
  letter-spacing: 0.04em;
`;

/* ---------- components ---------- */
function SkillCard({ skill }: { skill: Skill }) {
  const theme = useTheme();
  const isLight = theme.color.background === "#FFFFFF";
  const { name, icon, invertOnDark, context, level, score, main, related } =
    skill;

  return (
    <Card main={main}>
      {main && <MainTag>Main</MainTag>}
      <IconBox>
        <img
          src={icon}
          alt={name}
          style={invertOnDark && !isLight ? { filter: "invert(1)" } : undefined}
        />
      </IconBox>
      <div>
        <Name>{name}</Name>
        {related ? (
          <Related>{related}</Related>
        ) : (
          <ContextTag>{context}</ContextTag>
        )}
      </div>
      <ScoreCol>
        <Dots>
          {dotSteps.map((step) => (
            <Dot key={step} active={step <= score} />
          ))}
        </Dots>
        <LevelText>{level}</LevelText>
      </ScoreCol>
    </Card>
  );
}

function SkillList() {
  const [activeCat, setActiveCat] = useState<Category | "all">("all");

  const visibleCategories =
    activeCat === "all"
      ? categories
      : categories.filter(({ id }) => id === activeCat);

  const learning = skills.filter(({ context }) => context === "학습 중");

  return (
    <Container>
      <Header>
        <div>
          <Title>Skills</Title>
          <Subtitle>주로 사용하는 기술 스택</Subtitle>
        </div>
        <Legend>
          <LegendItem>
            <Dots>
              <Dot active /> <Dot active={false} /> <Dot active={false} />
              <Dot active={false} /> <Dot active={false} />
            </Dots>
            Beginner
          </LegendItem>
          <LegendItem>
            <Dots>
              <Dot active /> <Dot active /> <Dot active />
              <Dot active={false} /> <Dot active={false} />
            </Dots>
            Intermediate
          </LegendItem>
          <LegendItem>
            <Dots>
              {dotSteps.map((step) => (
                <Dot key={step} active />
              ))}
            </Dots>
            Advanced
          </LegendItem>
        </Legend>
      </Header>

      <Tabs>
        <Tab active={activeCat === "all"} onClick={() => setActiveCat("all")}>
          All
        </Tab>
        {categories.map(({ id, title }) => (
          <Tab
            key={id}
            active={activeCat === id}
            onClick={() => setActiveCat(id)}
          >
            {title}
          </Tab>
        ))}
      </Tabs>

      {visibleCategories.map(({ id, title }, index) => {
        const items = skills.filter((skill) => skill.category === id);

        return (
          <Section key={id}>
            <SectionTitle
              style={index === 0 ? { marginTop: 0 } : { marginTop: "4rem" }}
            >
              {title} <span>{items.length}</span>
            </SectionTitle>

            <Grid>
              {items.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </Grid>
          </Section>
        );
      })}

      <Learning>
        <LearningTag>Currently learning</LearningTag>
        <LearningNames>
          {learning.map(({ name }, i) => (
            <span key={name}>
              {i > 0 && " · "}
              <b>{name}</b>
            </span>
          ))}{" "}
          — 최근 관심 기술
        </LearningNames>
      </Learning>
    </Container>
  );
}

export default memo(SkillList);
