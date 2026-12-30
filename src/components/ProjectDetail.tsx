import { ReactNode, useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";

import { useAppDispatch } from "../hooks/useRedux";
import { changeRoute } from "../redux/route/slice";
import { reactNative, typescript, walletconnect } from "../assets/svgs";

/* ---------- types ---------- */
interface Screenshot {
  label: string;
  grad: string;
}

interface InfoItem {
  key: string;
  value: string;
}

interface ProblemSolution {
  problem: string;
  solution: string;
}

interface Metric {
  num: string;
  label: string;
}

interface ProjectDetailData {
  period: string;
  title: string;
  lead: string;
  info: InfoItem[];
  overview: string[];
  features: string[];
  problemSolution: ProblemSolution[];
  metrics: Metric[];
  techStack: { name: string; icon?: string }[];
  screenshots: Screenshot[];
  learned: string[];
  demoUrl: string;
  githubUrl: string;
  prevTitle: string;
  nextTitle: string;
}

/* ---------- data ---------- */
const project: ProjectDetailData = {
  period: "2024.06 — 2025.02 · 회사 프로젝트",
  title: "GknotWallet V3",
  lead: "BLE 하드웨어 지갑 연동과 Web3 기능을 전면 재구축한 지갑 앱. 레거시 구조를 걷어내고 인증·결제·지갑 연동을 하나의 파이프라인으로 통합했습니다.",
  info: [
    { key: "Role", value: "Frontend · 모바일 리드" },
    { key: "Team", value: "FE 2 · BE 2 · 디자이너 1" },
    { key: "Contribution", value: "아키텍처 · 지갑 연동 전담" },
  ],
  overview: [
    "기존 지갑 앱은 BLE 연결 안정성 문제와 스파게티 상태 관리로 유지보수가 어려운 상태였습니다. V3에서는 상태 구조를 재설계하고 Web3 연동 레이어를 분리했습니다.",
    "기술 선택의 근거(왜 이 구조인지)와 수치가 있다면 이 문단에 적습니다.",
  ],
  features: [
    "BLE 하드웨어 지갑 페어링·서명 플로우",
    "WalletConnect 기반 dApp 연동",
    "PG 결제 · 본인인증 연동",
    "생체인증 잠금 / 딥링크 라우팅",
  ],
  problemSolution: [
    {
      problem:
        "BLE 연결이 단말별로 불안정 — 재연결 로직이 화면마다 흩어져 있어 원인 추적이 불가능했습니다.",
      solution:
        "연결 상태를 단일 매니저로 통합 — 재시도·타임아웃·해제를 한 곳에서 관리하도록 리팩터링했습니다.",
    },
    {
      problem: "인증 플로우가 앱/지갑별로 중복 — 같은 인증을 세 곳에서 따로 구현.",
      solution:
        "AuthBridge 모듈로 추상화 — 공통 인터페이스로 묶어 신규 지갑 추가가 설정 한 줄로 끝나게 만들었습니다.",
    },
  ],
  metrics: [
    { num: "0.8s", label: "인증 처리 시간" },
    { num: "6종", label: "BLE 단말 지원" },
    { num: "3개사", label: "지갑 연동" },
  ],
  techStack: [
    { name: "React Native", icon: reactNative },
    { name: "TypeScript", icon: typescript },
    { name: "Redux Toolkit" },
    { name: "WalletConnect", icon: walletconnect },
    { name: "BLE" },
  ],
  screenshots: [
    { label: "[ 스크린샷 1 ]", grad: "linear-gradient(135deg,#1e293b,#0f172a)" },
    { label: "[ 스크린샷 2 ]", grad: "linear-gradient(135deg,#3b0764,#1e1b4b)" },
    { label: "[ 스크린샷 3 ]", grad: "linear-gradient(135deg,#052e16,#14532d)" },
    { label: "[ 스크린샷 4 ]", grad: "linear-gradient(135deg,#431407,#7c2d12)" },
  ],
  learned: [
    "하드웨어 연동은 “정상 경로”보다 “예외 경로” 설계가 품질을 가른다는 걸 배웠습니다. 상태 머신으로 연결 흐름을 명시적으로 모델링하는 접근이 이후 다른 프로젝트에도 재사용됐습니다.",
  ],
  demoUrl: "#",
  githubUrl: "#",
  prevTitle: "Shakalaka",
  nextTitle: "AuthBridge",
};

const mobile = "@media (max-width: 640px)";

/* ---------- styles ---------- */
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

const InfoStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  margin-bottom: 64px;
  overflow: hidden;

  & > div {
    padding: 18px 22px;
  }
  & > div + div {
    border-left: 1px solid ${({ theme }) => theme.color.border};
  }

  ${mobile} {
    grid-template-columns: 1fr;
    & > div + div {
      border-left: none;
      border-top: 1px solid ${({ theme }) => theme.color.border};
    }
  }
`;

const InfoKey = styled.div`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-bottom: 6px;
`;

const InfoValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
`;

const Section = styled.section`
  margin-bottom: 64px;

  h2 {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.color.chip};
    margin-bottom: 14px;

    &::before {
      content: "";
      width: 20px;
      height: 1px;
      background: ${({ theme }) => theme.color.chip};
      flex-shrink: 0;
    }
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

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 20px;

  li {
    display: flex;
    gap: 10px;
    align-items: baseline;
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 14px;
    line-height: 1.6;
  }
  li::before {
    content: "▸";
    color: ${({ theme }) => theme.color.chip};
    flex-shrink: 0;
  }

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const PSTable = styled.div`
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  overflow: hidden;
`;

const PSRow = styled.div`
  display: grid;
  grid-template-columns: 120px 1fr;

  & + & {
    border-top: 1px solid ${({ theme }) => theme.color.border};
  }

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const PSKey = styled.div<{ alt?: boolean }>`
  padding: 20px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme, alt }) => (alt ? "#a5b4fc" : theme.color.chip)};
  border-right: 1px solid ${({ theme }) => theme.color.border};
  display: flex;
  align-items: flex-start;

  ${mobile} {
    border-right: none;
    padding-bottom: 6px;
  }
`;

const PSValue = styled.div`
  padding: 20px;
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 14px;
  line-height: 1.7;

  b {
    color: ${({ theme }) => theme.color.text};
    font-weight: 700;
  }
`;

const Metrics = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const MetricCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  padding: 22px;
`;

const MetricNum = styled.div`
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.color.chip};
`;

const MetricLabel = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-top: 6px;
  line-height: 1.5;
`;

const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: ${({ theme }) => theme.color.text};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 999px;
  padding: 5px 12px;
`;

const ChipIcon = styled.img`
  width: 14px;
  height: 14px;
  display: block;
`;

const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;

  h2 {
    margin-bottom: 0;
  }
`;

const Gallery = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  margin: 0 -20px;
  padding: 0 20px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Shot = styled.div<{ bg: string }>`
  flex: 0 0 68%;
  aspect-ratio: 16 / 10;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg};
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  scroll-snap-align: start;
  cursor: zoom-in;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.color.chip};
  }

  ${mobile} {
    flex-basis: 82%;
  }
`;

const ArrowBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.color.border};
  background: transparent;
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  outline: none;
  transition:
    color 0.2s,
    border-color 0.2s;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.color.chip};
    border-color: ${({ theme }) => theme.color.chip};
  }
  & + & {
    margin-left: 8px;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.color.border};
  margin: 56px 0;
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

const PNav = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 44px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const PNavCard = styled.div<{ right?: boolean }>`
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  padding: 18px 22px;
  cursor: pointer;
  text-align: ${({ right }) => (right ? "right" : "left")};
  transition:
    border-color 0.2s,
    transform 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.color.chip};
    transform: translateY(-2px);
  }
`;

const PNavDir = styled.div`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-bottom: 6px;
`;

const PNavTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
`;

const Back = styled.span`
  display: inline-block;
  margin-top: 28px;
  font-size: 13px;
  color: ${({ theme }) => theme.color.textSecondary};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.color.chip};
  }
`;

/* ---------- lightbox ---------- */
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
  outline: none;
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const LightboxShot = styled.div<{ bg: string }>`
  width: min(960px, 84vw);
  aspect-ratio: 16 / 10;
  border-radius: 14px;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg};
  color: rgba(255, 255, 255, 0.7);
  font-size: 15px;
`;

const LbBtn = styled.button`
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.color.border};
  background: rgba(24, 24, 27, 0.8);
  color: ${({ theme }) => theme.color.text};
  font-size: 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  outline: none;
  transition:
    color 0.2s,
    border-color 0.2s;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.color.chip};
    border-color: ${({ theme }) => theme.color.chip};
  }
`;

const LbClose = styled(LbBtn)`
  top: 20px;
  right: 20px;
`;

const LbPrev = styled(LbBtn)`
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
`;

const LbNext = styled(LbBtn)`
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
`;

const LbCount = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  color: ${({ theme }) => theme.color.textSecondary};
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
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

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
    dispatch(changeRoute({ routeName: name }));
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
          <h2>Overview</h2>
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <h2>Key Features</h2>
          <FeatureList>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </FeatureList>
        </Section>
      </Reveal>

      <Reveal>
        <Section>
          <h2>Problem → Solution</h2>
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
          <h2>Results</h2>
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
          <h2>Tech Stack</h2>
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
            <h2>Screenshots</h2>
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
          <h2>What I Learned</h2>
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
