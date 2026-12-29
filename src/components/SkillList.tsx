import styled from "@emotion/styled";

/* ---------- types ---------- */
type Level = "Beginner" | "Intermediate" | "Advanced";
type Category = "mobile" | "frontend" | "backend" | "tools";

interface Skill {
  name: string;
  logo: string;
  category: Category;
  level: Level;
  percent: number;
  period: string;
  score: 1 | 2 | 3 | 4 | 5;
}

/* ---------- category data ---------- */
const categories: { id: Category; title: string }[] = [
  { id: "mobile", title: "Mobile" },
  { id: "frontend", title: "Frontend" },
  { id: "backend", title: "Backend & Infra" },
  { id: "tools", title: "Tools & Workflow" },
];

/* ---------- skill data ---------- */
const skills: Skill[] = [
  {
    name: "React Native",
    logo: "⚛️",
    category: "mobile",
    level: "Advanced",
    percent: 85,
    period: "2년+",
    score: 4,
  },
  {
    name: "Flutter",
    logo: "🦋",
    category: "mobile",
    level: "Advanced",
    percent: 85,
    period: "2년+",
    score: 4,
  },
  {
    name: "Android",
    logo: "🤖",
    category: "mobile",
    level: "Advanced",
    percent: 85,
    period: "2년+",
    score: 4,
  },
  {
    name: "React",
    logo: "⚛️",
    category: "frontend",
    level: "Advanced",
    percent: 92,
    period: "4년+",
    score: 4,
  },
  {
    name: "TypeScript",
    logo: "🔷",
    category: "frontend",
    level: "Advanced",
    percent: 85,
    period: "3년+",
    score: 4,
  },
  {
    name: "Next.js",
    logo: "▲",
    category: "frontend",
    level: "Intermediate",
    percent: 70,
    period: "1년+",
    score: 3,
  },
  {
    name: "JavaScript",
    logo: "🟨",
    category: "frontend",
    level: "Advanced",
    percent: 90,
    period: "4년+",
    score: 4,
  },
  {
    name: "CSS / Tailwind",
    logo: "🎨",
    category: "frontend",
    level: "Intermediate",
    percent: 65,
    period: "3년+",
    score: 3,
  },
  {
    name: "Firebase",
    logo: "🔥",
    category: "backend",
    level: "Intermediate",
    percent: 60,
    period: "2년+",
    score: 3,
  },
  {
    name: "Node.js",
    logo: "🟢",
    category: "backend",
    level: "Intermediate",
    percent: 62,
    period: "2년+",
    score: 3,
  },
  {
    name: "Docker",
    logo: "🐳",
    category: "backend",
    level: "Beginner",
    percent: 35,
    period: "6개월",
    score: 2,
  },
  {
    name: "AWS / Vercel",
    logo: "☁️",
    category: "backend",
    level: "Intermediate",
    percent: 55,
    period: "1년+",
    score: 3,
  },
  {
    name: "Redux Toolkit",
    logo: "🧰",
    category: "tools",
    level: "Advanced",
    percent: 80,
    period: "3년+",
    score: 4,
  },
  {
    name: "Figma",
    logo: "🎨",
    category: "tools",
    level: "Intermediate",
    percent: 58,
    period: "2년+",
    score: 3,
  },
  {
    name: "Git / GitHub",
    logo: "🌿",
    category: "tools",
    level: "Advanced",
    percent: 88,
    period: "4년+",
    score: 4,
  },
  {
    name: "Jest / Testing",
    logo: "🧪",
    category: "tools",
    level: "Beginner",
    percent: 30,
    period: "학습 중",
    score: 1,
  },
];

const dotSteps = [1, 2, 3, 4, 5];

/* ---------- styles ---------- */
const Container = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 80px 32px 100px;

  @media screen and (max-width: 800px) {
    padding: 48px 20px 80px;
  }
`;

const Header = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 48px;

  h1 {
    font-size: 32px;
    margin: 0;
  }
  p {
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 15px;
    margin-top: 8px;
  }
`;

const Section = styled.section`
  margin-bottom: 48px;
`;

const SectionHead = styled.div`
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-bottom: 20px;
  color: ${({ theme }) => theme.color.textSecondary};

  h2 {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  span {
    font-size: 12px;
  }
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.color.border};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.a`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 16px;
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.25s,
    box-shadow 0.25s,
    border-color 0.25s;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.color.primary};
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const Logo = styled.div`
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.color.background};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 12px;
  font-size: 22px;
`;

const Name = styled.div`
  font-size: 16px;
  font-weight: 600;
`;

const LevelText = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-top: 3px;
`;

const Bar = styled.div`
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: ${({ theme }) => theme.color.border};
`;

const BarFill = styled.div<{ percent: number }>`
  width: ${({ percent }) => percent}%;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.color.primary},
    ${({ theme }) => theme.color.chip}
  );
`;

const CardFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
`;

const Dots = styled.span`
  display: flex;
  gap: 5px;
`;

const Dot = styled.i<{ active: boolean }>`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ active, theme }) =>
    active ? theme.color.chip : theme.color.border};
`;

function SkillCard({ skill }: { skill: Skill }) {
  const { name, logo, level, percent, period, score } = skill;
  const href = "#";

  return (
    <Card href={href}>
      <CardTop>
        <Logo>{logo}</Logo>
        <div>
          <Name>{name}</Name>
          <LevelText>{level}</LevelText>
        </div>
      </CardTop>

      <Bar>
        <BarFill percent={percent} />
      </Bar>

      <CardFoot>
        <span>{period}</span>
        <Dots>
          {dotSteps.map((step) => (
            <Dot key={step} active={step <= score} />
          ))}
        </Dots>
      </CardFoot>
    </Card>
  );
}

export default function SkillList() {
  return (
    <Container>
      <Header>
        <div>
          <h1>Skills</h1>
          <p>지금까지 사용해온 기술들과 숙련도</p>
        </div>
      </Header>

      {categories.map(({ id, title }) => {
        const items = skills.filter((skill) => skill.category === id);

        return (
          <Section key={id}>
            <SectionHead>
              <h2>{title}</h2>
              <span>{items.length}</span>
            </SectionHead>

            <Grid>
              {items.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </Grid>
          </Section>
        );
      })}
    </Container>
  );
}
