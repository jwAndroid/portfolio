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
  title: "프로젝트 제목이 들어갑니다",
  desc: "이 프로젝트가 무엇을 하는지, 어떤 문제를 해결했는지 한두 문장으로 소개합니다. 대표작이므로 가장 임팩트 있는 설명을 배치하세요.",
  grad: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #0D9488 100%)",
  chips: ["React", "TypeScript", "Firebase"],
};

const defaultDesc = "간단한 한 줄 소개가 들어가는 자리입니다.";

const projects: Project[] = [
  {
    title: "프로젝트 2",
    grad: "linear-gradient(135deg,#334155,#0f172a)",
    color: "#94a3b8",
    chips: ["Vue", "Node"],
  },
  {
    title: "프로젝트 3",
    grad: "linear-gradient(135deg,#7c2d12,#431407)",
    color: "#fdba74",
    chips: ["React Native"],
  },
  {
    title: "프로젝트 4",
    grad: "linear-gradient(135deg,#14532d,#052e16)",
    color: "#86efac",
    chips: ["Next.js", "Tailwind"],
  },
  {
    title: "프로젝트 5",
    grad: "linear-gradient(135deg,#4a044e,#1e1b4b)",
    color: "#f0abfc",
    chips: ["Python", "Django"],
  },
  {
    title: "프로젝트 6",
    grad: "linear-gradient(135deg,#0c4a6e,#082f49)",
    color: "#7dd3fc",
    chips: ["Flutter"],
  },
];

/* ---------- theme & global ---------- */
const mobile = "@media (max-width: 800px)";

/* ---------- styles ---------- */
const Container = styled.div`
  max-width: 1140px;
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
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`;

const Card = styled("a", { shouldForwardProp: isNotVisibleProp })<RevealProps>`
  ${cardBase};
  border-radius: 16px;

  &:hover {
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
    border-color: ${({ theme }) => theme.color.primary};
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
  padding: 18px;

  h3 {
    font-size: 18px;
    margin-bottom: 8px;
  }
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 13px;
  line-height: 1.5;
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
  border-radius: 8px;
  padding: 3px 9px;
  opacity: 0.85;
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

      <FeaturedProject project={featured} onClick={handleNavigate(featured.title)} />

      <Grid>
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onClick={handleNavigate(project.title)}
          />
        ))}
      </Grid>
    </Container>
  );
}

export default memo(Projects);
