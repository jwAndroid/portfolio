import { memo, useEffect, useRef, useState } from "react";
import { css } from "@emotion/react";
import type { Theme } from "@emotion/react";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";

import { useAppDispatch } from "../hooks/useRedux";
import { changeRoute } from "../redux/route/slice";

/* ---------- types ---------- */
interface Project {
  title: string;
  grad: string;
  chips: string[];
  desc?: string;
  color?: string;
  image?: string;
}

type FeaturedData = Project & { desc: string };

type ThumbnailProps = Pick<Project, "image" | "title" | "grad" | "color"> & {
  size?: string;
  label: string;
};

interface RevealProps {
  visible: boolean;
}

interface ClickableProps {
  onClick?: () => void;
}

/* ---------- data ---------- */
// 실제 이미지가 있으면 각 항목에 image: '경로' 를 추가하세요.
const featured: FeaturedData = {
  title: "GknotWallet V3",
  desc: "BLE 하드웨어 지갑 연동과 Web3 기능을 전면 재구축한 지갑 앱",
  grad: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #0D9488 100%)",
  chips: ["React Native", "TypeScript", "Web3"],
};

const defaultDesc = "간단한 한 줄 소개가 들어가는 자리입니다.";

const workProjects: Project[] = [
  {
    title: "Shakalaka",
    desc: "아임포트·다날 PG 결제, 본인인증, 카카오 로그인을 구현한 커머스 앱",
    grad: "linear-gradient(135deg,#0c4a6e,#082f49)",
    color: "#7dd3fc",
    chips: ["React Native", "PG"],
  },
  {
    title: "Admin Dashboard",
    desc: "React 기반 사내 데이터 시각화 대시보드",
    grad: "linear-gradient(135deg,#7c2d12,#431407)",
    color: "#fdba74",
    chips: ["React"],
  },
  {
    title: "AuthBridge",
    desc: "지갑/앱 간 인증 연동 모듈",
    grad: "linear-gradient(135deg,#14532d,#052e16)",
    color: "#86efac",
    chips: ["RN"],
  },
  {
    title: "CES 데모 플랫폼",
    desc: "전시회용 RN/웹 하이브리드 데모",
    grad: "linear-gradient(135deg,#4a044e,#1e1b4b)",
    color: "#f0abfc",
    chips: ["RN", "Web"],
  },
];

const sideProjects: Project[] = [
  {
    title: "Portfolio Site",
    desc: "이 사이트 · React + Emotion 포트폴리오, 지속 업데이트 중",
    grad: "linear-gradient(135deg,#334155,#0f172a)",
    color: "#94a3b8",
    chips: ["React", "Emotion"],
  },
  {
    title: "Interactive Hero",
    desc: "WebGL/Three.js 인터랙티브 히어로 실험 · 진행 중",
    grad: "linear-gradient(135deg,#083344,#164e63)",
    color: "#67e8f9",
    chips: ["WebGL", "Three.js", "WIP"],
  },
];

const activities = [
  {
    icon: "⑃",
    label: "유틸/실험 라이브러리",
    desc: "GitHub 공개 패키지 · 유틸리티 3개",
    right: "github.com/jwAndroid →",
  },
  {
    icon: "✎",
    label: "기술 블로그 30편+",
    desc: "Velog/Tistory 학습 기록",
    right: "블로그 보기 →",
  },
  {
    icon: "⑃",
    label: "오픈소스 기여",
    desc: "문서 수정 · 이슈 리포트",
    right: "github →",
  },
];

/* ---------- theme & global ---------- */
const mobile = "@media (max-width: 800px)";

/* ---------- styles ---------- */
const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 32px 100px;

  ${mobile} {
    padding: 48px 20px 80px;
  }
`;

const Title = styled.h1`
  font-size: 32px;
  margin: 0;
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  margin: 8px 0 48px;
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.chip};
  margin: 72px 0 18px;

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

// 등장 애니메이션은 transform, hover 이동은 translate 를 써서 서로 덮어쓰지 않게 합니다.
const cardBase = ({ visible, theme }: RevealProps & { theme: Theme }) => css`
  display: block;
  overflow: hidden;
  background: ${theme.color.surface};
  border: 1px solid ${theme.color.border};
  color: inherit;
  text-decoration: none;
  opacity: ${visible ? 1 : 0};
  transform: translateY(${visible ? 0 : "24px"});
  transition:
    opacity 0.5s ease,
    transform 0.5s ease,
    translate 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    translate: 0 -4px;
  }
`;

const isNotVisibleProp = (prop: string) => prop !== "visible";

const FeaturedCard = styled("a", {
  shouldForwardProp: isNotVisibleProp,
})<RevealProps>`
  ${cardBase};
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  border-radius: 20px;
  margin-bottom: 40px;

  &:hover {
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6);
  }
  &:hover img {
    transform: scale(1.04);
  }

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const Card = styled("a", { shouldForwardProp: isNotVisibleProp })<RevealProps>`
  ${cardBase};
  border-radius: 18px;

  &:hover {
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
    border-color: ${({ theme }) => theme.color.chip};
  }
  &:hover img {
    transform: scale(1.05);
  }
`;

const Thumb = styled.div`
  aspect-ratio: 16 / 9;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }
`;

const Placeholder = styled.div<{ bg: string; fg: string; size?: string }>`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg};
  color: ${({ fg }) => fg};
  font-size: ${({ size }) => size || "13px"};
`;

const FeaturedBody = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;

  h2 {
    font-size: 26px;
  }
  p {
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 14px;
    line-height: 1.6;
  }
`;

const Badge = styled.span`
  align-self: flex-start;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.yellow};
  border: 1px solid ${({ theme }) => theme.color.yellow};
  padding: 3px 10px;
  border-radius: 999px;
`;

const CardBody = styled.div`
  padding: 20px 22px;

  h3 {
    font-size: 19px;
    margin-bottom: 8px;
  }
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 13px;
  line-height: 1.6;
  min-height: 40px;
`;

const ChipList = styled.div<{ spacing?: string }>`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: ${({ spacing = "14px" }) => spacing};
`;

const Chip = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.color.chip};
  border: 1px solid ${({ theme }) => theme.color.chip};
  border-radius: 999px;
  padding: 3px 10px;
  opacity: 0.85;
`;

const Go = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.color.chip};
  font-weight: 700;
`;

const ActList = styled.div`
  border-top: 1px solid ${({ theme }) => theme.color.border};
`;

const ActRow = styled.a`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: padding-left 0.2s ease;

  &:hover {
    padding-left: 8px;
  }
`;

const ActIcon = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid ${({ theme }) => theme.color.border};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: ${({ theme }) => theme.color.chip};
  flex-shrink: 0;
`;

const ActLabel = styled.span`
  flex: 1;
  font-size: 14px;

  b {
    font-weight: 700;
  }
  span {
    color: ${({ theme }) => theme.color.textSecondary};
  }
`;

const ActRight = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.color.chip};
  font-weight: 600;
`;

function useReveal() {
  const ref = useRef<HTMLAnchorElement>(null);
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
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, visible] as const;
}

/* ---------- components ---------- */
function Thumbnail({
  image,
  title,
  grad,
  color = "#fff",
  size,
  label,
}: ThumbnailProps) {
  return (
    <Thumb>
      {image ? (
        <img src={image} alt={title} />
      ) : (
        <Placeholder bg={grad} fg={color} size={size}>
          {label}
        </Placeholder>
      )}
    </Thumb>
  );
}

function Chips({ items, spacing }: { items: string[]; spacing?: string }) {
  return (
    <ChipList spacing={spacing}>
      {items.map((chip) => (
        <Chip key={chip}>{chip}</Chip>
      ))}
    </ChipList>
  );
}

function FeaturedProject({
  project,
  onClick,
}: {
  project: FeaturedData;
} & ClickableProps) {
  const { title, desc, chips, grad, color, image } = project;
  const [ref, visible] = useReveal();

  return (
    <FeaturedCard
      ref={ref}
      visible={visible}
      href="detail.html"
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
      }}
    >
      <Thumbnail
        image={image}
        title={title}
        grad={grad}
        color={color}
        size="14px"
        label="[ 대표 프로젝트 이미지 ]"
      />
      <FeaturedBody>
        <Badge>Featured</Badge>
        <h2>{title}</h2>
        <p>{desc}</p>
        <Chips items={chips} spacing="0" />
        <Go>자세히 보기 →</Go>
      </FeaturedBody>
    </FeaturedCard>
  );
}

function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
} & ClickableProps) {
  const { title, desc = defaultDesc, chips, grad, color, image } = project;

  const [ref, visible] = useReveal();

  return (
    <Card
      ref={ref}
      visible={visible}
      href="detail.html"
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
      }}
    >
      <Thumbnail
        image={image}
        title={title}
        grad={grad}
        color={color}
        label="[ 이미지 ]"
      />

      <CardBody>
        <h3>{title}</h3>
        <Desc>{desc}</Desc>
        <Chips items={chips} />
      </CardBody>
    </Card>
  );
}

function Projects() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleNavigate = (routeName: string) => () => {
    dispatch(changeRoute({ routeName }));
    navigate(`/projects/detail/${encodeURIComponent(routeName)}`);
  };

  return (
    <Container>
      <Title>Projects</Title>
      <Subtitle>지금까지 만들어온 프로젝트들</Subtitle>

      <FeaturedProject
        project={featured}
        onClick={handleNavigate(featured.title)}
      />

      <SectionTitle>
        Client &amp; Work <span>회사·클라이언트 프로젝트</span>
      </SectionTitle>

      <Grid>
        {workProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onClick={handleNavigate(project.title)}
          />
        ))}
      </Grid>

      <SectionTitle>
        Side Projects <span>개인 프로젝트 · 실험</span>
      </SectionTitle>
      <Grid>
        {sideProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onClick={handleNavigate(project.title)}
          />
        ))}
      </Grid>

      <SectionTitle>
        Also working on <span>기록 · 오픈소스 · 유틸</span>
      </SectionTitle>
      <ActList>
        {activities.map(({ icon, label, desc, right }) => (
          <ActRow key={label} href="#" onClick={(e) => e.preventDefault()}>
            <ActIcon>{icon}</ActIcon>
            <ActLabel>
              <b>{label}</b> <span>— {desc}</span>
            </ActLabel>
            <ActRight>{right}</ActRight>
          </ActRow>
        ))}
      </ActList>
    </Container>
  );
}

export default memo(Projects);
