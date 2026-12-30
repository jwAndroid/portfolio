import styled from "@emotion/styled";
import { memo, useEffect, useRef, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

const MOBILE = "@media (max-width: 640px)";

const Container = styled.div`
  margin: -16px 0 0;

  ${MOBILE} {
    margin: -20px 0 24px;
  }
`;

const Card = styled.div(({ theme }) => ({
  position: "relative",
  padding: "40px 48px",
  border: `1px solid color-mix(in srgb, ${theme.color.border} 80%, transparent)`,
  borderRadius: 20,
  background: `
    radial-gradient(560px 260px at 0% 0%, color-mix(in srgb, ${theme.color.primary} 15%, transparent), transparent 65%),
    radial-gradient(420px 220px at 100% 100%, color-mix(in srgb, ${theme.color.chip} 7%, transparent), transparent 60%),
    color-mix(in srgb, ${theme.color.surface} 45%, transparent)
  `,
  // backdropFilter: "blur(18px) saturate(160%)",
  // WebkitBackdropFilter: "blur(18px) saturate(160%)",
  boxShadow:
    "0 24px 60px -24px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06)",
  willChange: "transform",

  [MOBILE]: {
    padding: "28px 20px",
  },
}));

const Glare = styled.div`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(
    480px circle at var(--gx, 50%) var(--gy, 50%),
    rgba(255, 255, 255, 0.03),
    transparent 45%
  );
  opacity: var(--go, 0);
  transition: opacity 0.35s ease;
`;

const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  flex-wrap: wrap;
`;

const Num = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.15em",
  color: theme.color.chip,
}));

const Name = styled.div(({ theme }) => ({
  fontSize: 38,
  fontWeight: 800,
  letterSpacing: "-0.03em",
  marginTop: 8,
  lineHeight: 1.05,
  color: theme.color.text,

  "& .thin": {
    color: theme.color.textSecondary,
    fontWeight: 600,
  },

  [MOBILE]: {
    fontSize: 30,
  },
}));

const Role = styled.div(({ theme }) => ({
  fontSize: 15,
  color: theme.color.textSecondary,
  marginTop: 8,
}));

const OpenBadge = styled.a(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.06em",
  color: theme.color.chip,
  padding: "6px 12px",
  borderRadius: 999,
  border: `1px solid color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
  background: `color-mix(in srgb, ${theme.color.chip} 8%, transparent)`,
  whiteSpace: "nowrap",
  cursor: "pointer",
}));

const Body = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 1,
  background: theme.color.border,
  border: `1px solid ${theme.color.border}`,
  borderRadius: 14,
  overflow: "hidden",
  marginTop: 24,

  [MOBILE]: {
    gridTemplateColumns: "1fr",
  },
}));

const Cell = styled.div(({ theme }) => ({
  background: `
    radial-gradient(200px 120px at 0% 0%, color-mix(in srgb, ${theme.color.primary} 10%, transparent), transparent 70%),
    color-mix(in srgb, ${theme.color.surface} 65%, transparent)
  `,
  padding: "16px 18px",

  "& .n": {
    fontSize: 32,
    fontWeight: 800,
    letterSpacing: "-0.02em",
    color: theme.color.text,

    "& em": {
      fontStyle: "normal",
      color: theme.color.chip,
    },
  },

  "& .t": {
    fontSize: 14,
    color: theme.color.textSecondary,
    marginTop: 4,
  },
}));

const Foot = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 20,
  fontSize: 13,
  color: theme.color.textSecondary,
  gap: 10,
  flexWrap: "wrap",

  "& a": {
    color: theme.color.chip,
    fontWeight: 600,
    textDecoration: "none",

    "&:hover": {
      textDecoration: "underline",
    },
  },
}));

const stats = [
  { n: "24", suffix: "+", t: "완수 프로젝트" },
  { n: "3", suffix: "+", t: "현재 서비스 중" },
  { n: "5", suffix: "년+", t: "개발 경력" },
];

function ResumeCard() {
  const navigate = useNavigate();

  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const tick = () => {
    const c = current.current;
    const t = target.current;
    c.x += (t.x - c.x) * 0.08;
    c.y += (t.y - c.y) * 0.08;

    const el = cardRef.current;
    if (el) {
      el.style.transform = `perspective(1100px) rotateX(${(-c.y * 7).toFixed(3)}deg) rotateY(${(c.x * 9).toFixed(3)}deg)`;
    }

    if (Math.abs(t.x - c.x) > 0.0005 || Math.abs(t.y - c.y) > 0.0005) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = 0;
    }
  };

  const kick = () => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    target.current.x = (e.clientX - r.left) / r.width - 0.5;
    target.current.y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--gx", `${(target.current.x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(target.current.y + 0.5) * 100}%`);
    kick();
  };

  const handleEnter = () => {
    cardRef.current?.style.setProperty("--go", "1");
  };

  const handleLeave = () => {
    target.current = { x: 0, y: 0 };
    cardRef.current?.style.setProperty("--go", "0");
    kick();
  };

  return (
    <Container>
      <Card
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <Glare />

        <Head>
          <div>
            <Num>ABOUT</Num>
            <Name>
              JIWOONG CHOI
              <br />
              <span className="thin">최지웅</span>
            </Name>

            <Role>Full-Stack Developer</Role>
          </div>

          <OpenBadge
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              navigate("/about");
            }}
          >
            ● LET’S WORK TOGETHER
          </OpenBadge>
        </Head>

        <Body>
          {stats.map((s) => (
            <Cell key={s.t}>
              <div className="n">
                <em>{s.n}</em>
                {s.suffix}
              </div>

              <div className="t">{s.t}</div>
            </Cell>
          ))}
        </Body>

        <Foot>
          <a
            href="/about"
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.preventDefault();
              navigate("/about");
            }}
          >
            <Num>자세히 보기 →</Num>
          </a>
        </Foot>
      </Card>
    </Container>
  );
}

export default memo(ResumeCard);
