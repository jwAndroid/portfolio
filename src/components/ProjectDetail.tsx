import { ReactNode, useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";

/* ---------- types ---------- */
interface Screenshot {
  label: string;
  grad: string;
}

interface ProjectDetailData {
  period: string;
  title: string;
  lead: string;
  overview: string[];
  techStack: string[];
  screenshots: Screenshot[];
  demoUrl: string;
  githubUrl: string;
}

/* ---------- data ---------- */
const project: ProjectDetailData = {
  period: "2025.03 — 2025.08 · 개인 프로젝트",
  title: "프로젝트 제목이 들어갑니다",
  lead: '이 프로젝트가 해결한 문제와 핵심 가치를 두세 문장으로 요약합니다. 방문자가 5초 안에 "이게 뭔지" 알 수 있게.',
  overview: [
    "프로젝트의 배경과 목표를 설명합니다. 어떤 문제를 발견했고, 왜 이 기술 스택을 선택했는지 기술적 의사결정도 함께 적으면 좋습니다.",
    '구체적인 수치(사용자 수, 처리량, 성능 개선 등)가 있다면 반드시 넣으세요. "인증 처리 속도를 40% 개선" 같은 문장이 신뢰도를 크게 올립니다.',
  ],
  techStack: ["React", "TypeScript", "Firebase", "Redux Toolkit", "Emotion"],
  screenshots: [
    {
      label: "[ 스크린샷 1 ]",
      grad: "linear-gradient(135deg,#1e293b,#0f172a)",
    },
    {
      label: "[ 스크린샷 2 ]",
      grad: "linear-gradient(135deg,#3b0764,#1e1b4b)",
    },
    {
      label: "[ 스크린샷 3 ]",
      grad: "linear-gradient(135deg,#052e16,#14532d)",
    },
    {
      label: "[ 스크린샷 4 ]",
      grad: "linear-gradient(135deg,#431407,#7c2d12)",
    },
  ],
  demoUrl: "#",
  githubUrl: "#",
};

const mobile = "@media (max-width: 640px)";

const Container = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 40px 20px 80px;
`;

const RevealBox = styled.div<{ visible: boolean }>`
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  transform: translateY(${({ visible }) => (visible ? 0 : "20px")});
  transition:
    opacity 0.5s ease,
    transform 0.5s ease;
`;

const Hero = styled.div`
  aspect-ratio: 16 / 8;
  margin-bottom: 36px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #0d9488 100%);
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
`;

const Badge = styled.span`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.yellow};
  border: 1px solid ${({ theme }) => theme.color.yellow};
  padding: 3px 10px;
  border-radius: 999px;
`;

const Period = styled.span`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 13px;
`;

const Title = styled.h1`
  font-size: 36px;
  line-height: 1.25;
  margin-bottom: 20px;

  ${mobile} {
    font-size: 26px;
  }
`;

const Lead = styled.p`
  font-size: 17px;
  color: ${({ theme }) => theme.color.text};
  line-height: 1.7;
  margin-bottom: 28px;
`;

const Section = styled.section`
  margin-bottom: 36px;

  h2 {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.color.textSecondary};
    margin-bottom: 14px;
  }
  p {
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 15px;
    line-height: 1.75;
  }
  p + p {
    margin-top: 12px;
  }
`;

const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Chip = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.chip};
  border-radius: 8px;
  padding: 5px 12px;
`;

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const Shot = styled.div<{ bg: string }>`
  aspect-ratio: 16 / 10;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg};
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
`;

const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.color.border};
  margin: 40px 0;
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const Button = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const PrimaryButton = styled(Button)`
  background: ${({ theme }) => theme.color.primary};
  color: #fff;

  &:hover {
    box-shadow: 0 8px 24px rgba(79, 70, 229, 0.4);
  }
`;

const GhostButton = styled(Button)`
  color: ${({ theme }) => theme.color.textSecondary};
  border: 1px solid ${({ theme }) => theme.color.border};

  &:hover {
    color: ${({ theme }) => theme.color.text};
    border-color: ${({ theme }) => theme.color.textSecondary};
  }
`;

/* ---------- components ---------- */
function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <RevealBox ref={ref} visible={visible}>
      {children}
    </RevealBox>
  );
}

export default function ProjectDetail() {
  const {
    period,
    title,
    lead,
    overview,
    techStack,
    screenshots,
    demoUrl,
    githubUrl,
  } = project;

  return (
    <Container>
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
        <Section>
          <h2>Overview</h2>
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <h2>Tech Stack</h2>
          <ChipList>
            {techStack.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </ChipList>
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <h2>Screenshots</h2>
          <Gallery>
            {screenshots.map((shot) => (
              <Shot key={shot.label} bg={shot.grad}>
                {shot.label}
              </Shot>
            ))}
          </Gallery>
        </Section>
      </Reveal>

      <Divider />

      <Reveal>
        <Links>
          <PrimaryButton href={demoUrl}>Live Demo →</PrimaryButton>
          <GhostButton href={githubUrl}>GitHub ↗</GhostButton>
        </Links>
      </Reveal>
    </Container>
  );
}
