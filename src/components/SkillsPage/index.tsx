import { memo, useState } from "react";
import { useTheme } from "@emotion/react";
import { Helmet } from "react-helmet-async";

import { categories, dotSteps, skills } from "./data";
import {
  Card,
  ContextTag,
  Container,
  Dot,
  Dots,
  Grid,
  Header,
  IconBox,
  Learning,
  LearningNames,
  LearningTag,
  Legend,
  LegendItem,
  LevelText,
  MainTag,
  Name,
  Related,
  ScoreCol,
  Section,
  SectionTitle,
  Subtitle,
  Tab,
  Tabs,
  Title,
} from "./styles";
import type { Category, Skill } from "./types";

function SkillCard({ skill }: { skill: Skill }) {
  const theme = useTheme();
  const { isLight } = theme;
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

function SkillsPage() {
  const [activeCat, setActiveCat] = useState<Category | "all">("all");

  const visibleCategories =
    activeCat === "all"
      ? categories
      : categories.filter(({ id }) => id === activeCat);

  const learning = skills.filter(({ context }) => context === "학습 중");

  return (
    <Container>
      <Helmet title="Skills" />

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

export default memo(SkillsPage);
