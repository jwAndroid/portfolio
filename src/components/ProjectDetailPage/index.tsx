import { ReactNode, useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

import { useReveal } from "../../hooks";

import SectionTitle from "../SectionTitle";
import {
  Container,
  RevealBox,
  Hero,
  Meta,
  Badge,
  Period,
  Title,
  Lead,
  InfoStrip,
  InfoKey,
  InfoValue,
  Section,
  FeatureList,
  PSTable,
  PSRow,
  PSKey,
  PSValue,
  Metrics,
  MetricCard,
  MetricNum,
  MetricLabel,
  ChipList,
  Chip,
  ChipIcon,
  SectionHead,
  Gallery,
  Shot,
  ArrowBtn,
  Divider,
  Links,

  PrimaryButton,
  GhostButton,
  PNav,
  PNavCard,
  PNavDir,
  PNavTitle,
  Back,
  Overlay,
  LightboxShot,

  LbClose,
  LbPrev,
  LbNext,
  LbCount,
} from "./styles";
import { project } from "./data";

/* ---------- components ---------- */
function Reveal({ children }: { children: ReactNode }) {
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <RevealBox ref={ref} visible={visible}>
      {children}
    </RevealBox>
  );
}

export default function ProjectDetailPage() {
  const navigate = useNavigate();

  const {
    period,
    title,
    lead,
    info,
    overview,
    features,
    problemSolution,
    metrics,
    techStack,
    screenshots,
    learned,
    demoUrl,
    githubUrl,
    prevTitle,
    nextTitle,
  } = project;

  const goTo = (name: string) => () => {
    navigate(`/projects/detail/${encodeURIComponent(name)}`);
  };

  const galleryRef = useRef<HTMLDivElement>(null);
  const scrollGallery = (dir: number) => {
    const el = galleryRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return undefined;
    const total = screenshots.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") {
        setLightbox((i) => (i === null ? i : (i - 1 + total) % total));
      }
      if (e.key === "ArrowRight") {
        setLightbox((i) => (i === null ? i : (i + 1) % total));
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, screenshots.length]);

  const step = (dir: number) =>
    setLightbox((i) =>
      i === null ? i : (i + dir + screenshots.length) % screenshots.length,
    );

  return (
    <Container>
      <Helmet title="Detail" />

      <Reveal>
        <Hero>[ 히어로 이미지 / 스크린샷 ]</Hero>
      </Reveal>

      <Reveal>
        <Meta>
          <Badge>Featured</Badge>
          <Period>{period}</Period>
        </Meta>
      </Reveal>

      <Reveal>
        <Title>{title}</Title>
      </Reveal>
      <Reveal>
        <Lead>{lead}</Lead>
      </Reveal>

      <Reveal>
        <InfoStrip>
          {info.map(({ key, value }) => (
            <div key={key}>
              <InfoKey>{key}</InfoKey>
              <InfoValue>{value}</InfoValue>
            </div>
          ))}
        </InfoStrip>
      </Reveal>

      <Reveal>
        <Section>
          <SectionTitle>Overview</SectionTitle>
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <SectionTitle>Key Features</SectionTitle>
          <FeatureList>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </FeatureList>
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <SectionTitle>Problem → Solution</SectionTitle>
          <PSTable>
            {problemSolution.map(({ problem, solution }) => (
              <div key={problem}>
                <PSRow>
                  <PSKey>Problem</PSKey>
                  <PSValue>{problem}</PSValue>
                </PSRow>
                <PSRow>
                  <PSKey alt>Solution</PSKey>
                  <PSValue>{solution}</PSValue>
                </PSRow>
              </div>
            ))}
          </PSTable>
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <SectionTitle>Results</SectionTitle>
          <Metrics>
            {metrics.map(({ num, label }) => (
              <MetricCard key={label}>
                <MetricNum>{num}</MetricNum>
                <MetricLabel>{label}</MetricLabel>
              </MetricCard>
            ))}
          </Metrics>
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <SectionTitle>Tech Stack</SectionTitle>
          <ChipList>
            {techStack.map(({ name, icon }) => (
              <Chip key={name}>
                {icon && <ChipIcon src={icon} alt={name} />}
                {name}
              </Chip>
            ))}
          </ChipList>
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <SectionHead>
            <SectionTitle>Screenshots</SectionTitle>
            <div>
              <ArrowBtn type="button" onClick={() => scrollGallery(-1)}>
                ‹
              </ArrowBtn>
              <ArrowBtn type="button" onClick={() => scrollGallery(1)}>
                ›
              </ArrowBtn>
            </div>
          </SectionHead>
          <Gallery ref={galleryRef}>
            {screenshots.map((shot, i) => (
              <Shot
                key={shot.label}
                bg={shot.grad}
                onClick={() => setLightbox(i)}
              >
                {shot.label}
              </Shot>
            ))}
          </Gallery>
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <SectionTitle>What I Learned</SectionTitle>
          {learned.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
      </Reveal>

      <Divider />

      <Reveal>
        <Links>
          <PrimaryButton href={demoUrl}>Live Demo →</PrimaryButton>
          <GhostButton href={githubUrl}>GitHub ↗</GhostButton>
        </Links>
      </Reveal>

      <PNav>
        <PNavCard onClick={goTo(prevTitle)}>
          <PNavDir>← Prev</PNavDir>
          <PNavTitle>{prevTitle}</PNavTitle>
        </PNavCard>
        <PNavCard right onClick={goTo(nextTitle)}>
          <PNavDir>Next →</PNavDir>
          <PNavTitle>{nextTitle}</PNavTitle>
        </PNavCard>
      </PNav>

      <Back onClick={() => navigate("/projects")}>← 프로젝트 목록으로</Back>

      {lightbox !== null && screenshots[lightbox] && (
        <Overlay onClick={() => setLightbox(null)}>
          <LbClose
            type="button"
            aria-label="닫기"
            onClick={(e) => {
              e.currentTarget.blur();
              setLightbox(null);
            }}
          >
            ×
          </LbClose>
          <LbPrev
            type="button"
            aria-label="이전"
            onClick={(e) => {
              e.stopPropagation();
              e.currentTarget.blur();
              step(-1);
            }}
          >
            ‹
          </LbPrev>
          <LightboxShot
            bg={screenshots[lightbox].grad}
            onClick={(e) => e.stopPropagation()}
          >
            {screenshots[lightbox].label}
          </LightboxShot>
          <LbNext
            type="button"
            aria-label="다음"
            onClick={(e) => {
              e.stopPropagation();
              e.currentTarget.blur();
              step(1);
            }}
          >
            ›
          </LbNext>
          <LbCount>
            {lightbox + 1} / {screenshots.length}
          </LbCount>
        </Overlay>
      )}
    </Container>
  );
}
