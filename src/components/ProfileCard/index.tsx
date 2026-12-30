import { memo, useEffect, useRef, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

import { stats } from "./data";
import {
  Body,
  Card,
  Cell,
  Container,
  Foot,
  Glare,
  Head,
  Name,
  Num,
  OpenBadge,
  Role,
} from "./styles";

function ProfileCard() {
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

export default memo(ProfileCard);
