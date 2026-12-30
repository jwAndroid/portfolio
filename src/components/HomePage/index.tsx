import { useTheme } from "@emotion/react";
import { memo } from "react";
import { Helmet } from "react-helmet-async";

import ContactCta from "../ContactCta";
import CareerTimeline from "../CareerTimeline";
import FeaturedProjects from "../FeaturedProjects";
import HowIWork from "../HowIWork";
import ProfileCard from "../ProfileCard";
import SectionTitle from "../SectionTitle";
import TechTicker from "../TechTicker";

import { learningItems, skills } from "./data";
import {
  BioGlow,
  BioSection,
  BioText,
  GradText,
  Hero,
  IconCell,
  IconImg,
  IconLabel,
  IconRow,
  Kicker,
  LearnChip,
  LearnChips,
  LearnIcon,
  OutlineText,
  Rule,
  Section,
  SectionHead,
  SkillCard,
  SkillCat,
  SkillDescText,
  SkillDescTitle,
  SkillDescWrap,
  SkillGrid,
  SolidLine,
  Title,
  ViewAll,
  Wrap,
} from "./styles";

function HomePage() {
  const theme = useTheme();
  const { isLight } = theme;

  return (
    <Wrap>
      <Helmet title="JW | Application Developer" />

      <Hero>
        <Kicker>PORTFOLIO</Kicker>
        <Title>
          <SolidLine>CHOI</SolidLine>
          <OutlineText>JIWOONG</OutlineText>
          <GradText>DEVELOPER</GradText>
        </Title>
      </Hero>

      <ProfileCard />

      <TechTicker ctaLabel="" ctaHref="/projects" />

      <Rule />

      <BioSection>
        <BioGlow />
        <BioText>
          작은 불편까지 코드로 풀어내는 <em>풀스택 개발자</em>입니다.
          커머스·핀테크 도메인에서 모바일과 웹을 오가며,{" "}
          <em>오래 쓰이는 화면</em>을 만들어왔습니다.
        </BioText>
      </BioSection>

      <CareerTimeline style={{ paddingTop: 0 }} />

      <Rule style={{ margin: 0 }} />

      <Section>
        <SectionHead>
          <SectionTitle>Core Skills</SectionTitle>
          <ViewAll to="/about">View all →</ViewAll>
        </SectionHead>

        <SkillGrid>
          {skills.map((skill) => (
            <div key={skill.cat}>
              <SkillCard>
                <SkillCat>{skill.cat}</SkillCat>
                <IconRow>
                  {skill.icons.map((s) => (
                    <IconCell key={s.label}>
                      <IconImg
                        src={s.icon}
                        alt={s.label}
                        style={
                          s.invertOnLight && isLight
                            ? { filter: "invert(1)" }
                            : undefined
                        }
                      />
                      <IconLabel>{s.label}</IconLabel>
                    </IconCell>
                  ))}
                </IconRow>
              </SkillCard>
              <SkillDescWrap>
                <SkillDescTitle>{skill.title}</SkillDescTitle>
                <SkillDescText>{skill.desc}</SkillDescText>
              </SkillDescWrap>
            </div>
          ))}
        </SkillGrid>
      </Section>

      <Rule style={{ margin: 0 }} />

      <Section>
        <SectionTitle>Learning Now</SectionTitle>
        <LearnChips>
          {learningItems.map((item) => (
            <LearnChip key={item.name}>
              <LearnIcon
                src={item.icon}
                alt=""
                style={isLight ? undefined : { filter: "invert(1)" }}
              />
              <b>{item.name}</b> · {item.desc}
            </LearnChip>
          ))}
        </LearnChips>
      </Section>

      <Rule style={{ margin: 0 }} />

      <HowIWork />

      <Rule />

      <FeaturedProjects />

      <Rule />

      <ContactCta />
    </Wrap>
  );
}

export default memo(HomePage);
