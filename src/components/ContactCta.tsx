import styled from "@emotion/styled";
import { memo } from "react";
import { Link } from "react-router-dom";

const Wrap = styled.div`
  padding: 70px 0 90px;
  text-align: center;
`;

const Kicker = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: theme.color.chip,
}));

const Title = styled.h3(({ theme }) => ({
  margin: "16px 0 0",
  fontSize: "clamp(30px, 4.5vw, 46px)",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  color: theme.color.text,
}));

const Desc = styled.p(({ theme }) => ({
  margin: "12px 0 0",
  fontSize: 15,
  color: theme.color.textSecondary,
}));

const Button = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  marginTop: 28,
  padding: "13px 28px",
  borderRadius: 999,
  fontSize: 15,
  fontWeight: 700,
  color: theme.color.background,
  background: theme.color.chip,
  transition: "transform .2s, filter .2s",

  "&:hover": {
    transform: "translateY(-2px)",
    filter: "brightness(1.1)",
  },
}));

const Alt = styled.div(({ theme }) => ({
  marginTop: 16,
  fontSize: 13,
  color: theme.color.textSecondary,

  "& a": {
    color: theme.color.textSecondary,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    transition: "color .2s",
  },

  "& a:hover": {
    color: theme.color.chip,
  },
}));

function ContactCta() {
  return (
    <Wrap>
      <Kicker>Get in touch</Kicker>
      <Title>함께 만들 준비 됐습니다</Title>
      <Desc>새로운 기회, 협업, 가벼운 커피챗 전부 환영합니다.</Desc>
      <Button to="/about">이메일 보내기 →</Button>
      <Alt>
        또는{" "}
        <a href="https://github.com/jwAndroid" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </Alt>
    </Wrap>
  );
}

export default memo(ContactCta);
