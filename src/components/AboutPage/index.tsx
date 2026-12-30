import { memo, useState } from "react";
import { Helmet } from "react-helmet-async";

import { image } from "../../styles/theme";
import {

  Wrap,
  PageTitle,
  PageSub,
  Head,
  Photo,
  Name,
  Role,
  PdfButton,
  Metrics,
  Metric,
  Grid,
  Side,
  InfoRow,
  MiniTitle,
  Cert,
  Main,
  SectionNum,
  SectionTitle,
  Prose,
  Quote,
  Exp,
  ExpItem,
  ExpDot,
  ExpHead,
  HeadMain,
  ExpPeriod,
  ExpRole,
  ExpCo,
  Chev,
  ExpBody,
  ProjCarousel,
  ProjCard,
  TitleLink,
  StackCarousel,
  Stack,
  LearnList,
  LearnItem,
  LearnDot,
  LearnBody,
  LearnTitle,
  Badge,
  LearnDesc,
  ActRow,
} from "./styles";
import {
  metrics,
  infoRows,
  prefs,
  certs,
  careers,
  projects,
  stacks,
  learnItems,
  activities,
} from "./data";

function AboutPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Wrap>
      <Helmet title="About" />

      <PageTitle>About</PageTitle>
      <PageSub>경력과 프로젝트를 정리한 이력서</PageSub>

      <Head>
        <Photo>
          <img src={image.profile} alt="프로필" />
        </Photo>
        <div>
          <Name>
            최지웅 <span className="en">Jiwoong Choi</span>
          </Name>
          <Role>Mobile / Frontend Developer · 5년차</Role>
        </div>
        <PdfButton type="button">이력서 PDF 다운로드 ↓</PdfButton>
      </Head>

      <Metrics>
        {metrics.map((m) => (
          <Metric key={m.label}>
            <div className="v">
              <em>{m.v}</em>
              {m.suffix}
            </div>
            <div className="l">{m.label}</div>
            <div className="s">{m.sub}</div>
          </Metric>
        ))}
      </Metrics>

      <Grid>
        <Side>
          <div>
            <MiniTitle>Info</MiniTitle>
            {infoRows.map((row) => (
              <InfoRow key={row.k}>
                <span className="k">{row.k}</span>
                <span className="v">{row.v}</span>
              </InfoRow>
            ))}
          </div>
          <div>
            <MiniTitle>Preference</MiniTitle>
            {prefs.map((row) => (
              <InfoRow key={row.k}>
                <span className="k">{row.k}</span>
                <span className="v">{row.v}</span>
              </InfoRow>
            ))}
          </div>
          <div>
            <MiniTitle>Licenses &amp; Certifications</MiniTitle>
            {certs.map((cert) => (
              <Cert key={cert.t}>
                <div className="t">
                  <span>{cert.t}</span>
                  <span className={cert.prog ? "badge prog" : "badge"}>
                    {cert.badge}
                  </span>
                </div>
                {cert.d ? (
                  <div className="d">{cert.d}</div>
                ) : (
                  <div className="y">{cert.y}</div>
                )}
              </Cert>
            ))}
          </div>
        </Side>

        <Main>
          <section>
            <SectionNum>01</SectionNum>
            <SectionTitle>자기소개서</SectionTitle>
            <Quote>
              &ldquo;사용자가 느끼는 작은 불편까지 코드로 풀어내는
              개발자입니다.&rdquo;
            </Quote>
            <Prose>
              웹 프론트엔드와 <b>React Native 모바일 앱</b>을 넘나들며{" "}
              <b>24개 이상의 프로젝트</b>를 완수했습니다. 블록체인 지갑, PG
              결제, 본인인증 등 <b>핀테크 도메인</b>에서 실제 서비스 운영 경험이
              있으며, 단순히 화면을 구현하는 것을 넘어{" "}
              <b>왜 이 기능이 필요한지</b>부터 질문하고 사용자 흐름을 먼저
              설계합니다. 레거시 앱의 스토리지 마이그레이션, 인증 플로우
              재구축처럼{" "}
              <b>&ldquo;기존 서비스를 망가뜨리지 않고 개선하는 작업&rdquo;</b>에
              강합니다. 개인 프로젝트와 기술 블로그로 React/TypeScript 생태계를
              꾸준히 학습하고 있습니다. 항상 &ldquo;이 코드가 1년 뒤에도
              읽히는가&rdquo;를 기준으로 일해왔으며, 보안이 중요한 도메인에서
              데이터 무결성과 사용자 경험의 균형을 고민합니다.
            </Prose>
          </section>

          <section>
            <SectionNum>02</SectionNum>
            <SectionTitle>How I Work</SectionTitle>
            <Quote>
              &ldquo;만들어달라는 것을 만드는 게 아니라, 필요한 것을
              만듭니다.&rdquo;
            </Quote>
            <Prose>
              일을 시작할 때 <b>왜 필요한지부터 묻습니다.</b> 문제의 배경을
              이해하면 더 작은 범위로 더 큰 효과를 내는 방법이 보이고,
              불필요한 화면을 만들지 않게 됩니다.
            </Prose>
            <Prose>
              그 다음은 <b>작게 쪼개서 빠르게</b> 만듭니다. 동작하는 단위로
              나누고 피드백 주기를 짧게 가져갑니다. 방향이 틀어져도 금방
              돌아올 수 있으니까요.
            </Prose>
            <Prose>
              코드는 <b>나중의 나를 돕도록</b> 씁니다. 타입과 테스트가 속도를
              늦추는 게 아니라 오히려 지켜줍니다. 마지막으로 로딩, 빈 화면,
              인터랙션 같은 <b>디테일의 끝</b>까지 챙깁니다.
            </Prose>
          </section>

          <section>
            <SectionNum>03</SectionNum>
            <SectionTitle>
              대표 프로젝트{" "}
              <TitleLink href="/projects">전체 프로젝트 보기</TitleLink>
            </SectionTitle>
            <ProjCarousel>
              {projects.map((p) => (
                <ProjCard key={p.name}>
                  <div className="name">{p.name}</div>
                  <div className="meta">{p.meta}</div>
                </ProjCard>
              ))}
            </ProjCarousel>
          </section>

          <section>
            <SectionNum>04</SectionNum>
            <SectionTitle>
              경력기술서{" "}
              <span className="count">총 {careers.length}개 경력</span>
            </SectionTitle>
            <Exp>
              {careers.map((career, i) => (
                <ExpItem key={career.period}>
                  <ExpDot />
                  <ExpHead
                    onClick={() => setOpenIndex(i === openIndex ? -1 : i)}
                  >
                    <HeadMain>
                      <ExpPeriod>{career.period}</ExpPeriod>
                      <ExpRole>{career.role}</ExpRole>
                      <ExpCo>{career.co}</ExpCo>
                    </HeadMain>
                    <Chev $open={i === openIndex}>▾</Chev>
                  </ExpHead>
                  <ExpBody $open={i === openIndex}>{career.bullets}</ExpBody>
                </ExpItem>
              ))}
            </Exp>
          </section>

          <section>
            <SectionNum>05</SectionNum>
            <SectionTitle>기술 스택</SectionTitle>
            <StackCarousel>
              {stacks.map((s) => (
                <Stack key={s.cat}>
                  <div className="cat">{s.cat}</div>
                  <div className="items">{s.items}</div>
                </Stack>
              ))}
            </StackCarousel>
          </section>

          <section>
            <SectionNum>06</SectionNum>
            <SectionTitle>
              학습 중{" "}
              <span className="count">
                진행{learnItems.filter((i) => !i.plan).length} · 예정{" "}
                {learnItems.filter((i) => i.plan).length}
              </span>
            </SectionTitle>
            <LearnList>
              {learnItems.map((item) => (
                <LearnItem key={item.title}>
                  <LearnDot $plan={item.plan} />
                  <LearnBody>
                    <LearnTitle>
                      {item.title} <Badge $plan={item.plan}>{item.badge}</Badge>
                    </LearnTitle>
                    <LearnDesc>{item.desc}</LearnDesc>
                  </LearnBody>
                </LearnItem>
              ))}
            </LearnList>
          </section>

          <section>
            <SectionNum>07</SectionNum>
            <SectionTitle>개인 프로젝트</SectionTitle>
            <div>
              {activities.map((a) => (
                <ActRow key={a.r}>
                  <span className="l">{a.l}</span>
                  <span className="r">{a.r}</span>
                </ActRow>
              ))}
            </div>
          </section>
        </Main>
      </Grid>
    </Wrap>
  );
}

export default memo(AboutPage);
