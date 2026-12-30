import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { Link } from "react-router-dom";

import { MOBILE } from "../../styles/breakpoints";

import Container from "../Container";

export const rise = keyframes`
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
`;

export const fade = keyframes`
  to {
    opacity: 1;
  }
`;

export const gradShift = keyframes`
  from {
    background-position: 0% 0;
  }
  to {
    background-position: 100% 0;
  }
`;

export const Wrap = styled(Container)`
  display: flex;
  flex-direction: column;

  ${MOBILE} {
    padding: 60px 20px 0;
  }
`;

export const Hero = styled.div`
  position: relative;
  isolation: isolate;
  padding: 80px 0 80px;
  cursor: default;
  user-select: none;
  caret-color: transparent;

  ${MOBILE} {
    padding: 48px 0 60px;
  }
`;

export const Kicker = styled.div`
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.chip};
  opacity: 0;
  animation: ${fade} 0.6s ease 0.05s forwards;
`;

export const Title = styled.h1(({ theme }) => ({
  margin: 0,
  fontSize: "clamp(56px, 10vw, 130px)",
  fontWeight: 800,
  letterSpacing: "-0.04em",
  lineHeight: 0.95,
  color: theme.color.text,

  [MOBILE]: {
    fontSize: 52,
  },
}));

export const SolidLine = styled.span`
  display: block;
  opacity: 0;
  transform: translateY(60px);
  filter: blur(12px);
  animation: ${rise} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0s forwards;
`;

export const OutlineText = styled.span`
  display: block;
  color: transparent;
  -webkit-text-stroke: 1.5px ${({ theme }) => theme.color.textSecondary};
  opacity: 0;
  transform: translateY(60px);
  filter: blur(12px);
  animation: ${rise} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards;
`;

export const GradText = styled.span`
  display: block;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.color.primary},
    ${({ theme }) => theme.color.chip},
    ${({ theme }) => theme.color.primary}
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  opacity: 0;
  transform: translateY(60px);
  filter: blur(12px);
  animation:
    ${gradShift} 6s ease-in-out infinite alternate,
    ${rise} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.24s forwards;
`;

export const Rule = styled.div(({ theme }) => ({
  height: 1,
  background: `linear-gradient(90deg, ${theme.color.border}, transparent)`,
  margin: "24px 0",
}));

export const Section = styled.section`
  padding: 56px 0;
`;

export const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const ViewAll = styled(Link)(({ theme }) => ({
  fontSize: 12,
  fontWeight: 600,
  color: theme.color.textSecondary,
  textDecoration: "none",
  transition: "color 0.2s",

  "&:hover": {
    color: theme.color.chip,
  },
}));

export const BioSection = styled.section`
  position: relative;
  isolation: isolate;
  padding: 96px 0;
`;

export const BioGlow = styled.div(({ theme }) => ({
  position: "absolute",
  inset: 0,
  zIndex: 0,
  pointerEvents: "none",
  background: `linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, ${theme.color.chip} 14%, transparent) 30%,
    color-mix(in srgb, ${theme.color.primary} 14%, transparent) 70%,
    transparent
  )`,
  filter: "blur(40px)",
}));

export const BioText = styled.p(({ theme }) => ({
  position: "relative",
  zIndex: 1,
  margin: "20px auto 0",
  fontSize: "clamp(24px, 3.4vw, 34px)",
  fontWeight: 700,
  lineHeight: 1.55,
  letterSpacing: "-0.03em",
  maxWidth: 1020,
  textAlign: "center",
  color: theme.color.text,

  "& em": {
    fontStyle: "normal",
    background: `linear-gradient(90deg, ${theme.color.chip}, ${theme.color.primary})`,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  },
}));

export const LearnChips = styled.div`
  margin-top: 20px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-content: flex-start;
`;

export const LearnChip = styled.span(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  fontSize: 13,
  fontWeight: 600,
  color: theme.color.textSecondary,
  border: `1px solid ${theme.color.border}`,
  borderRadius: 999,
  padding: "8px 16px",
  transition: "border-color 0.2s, transform 0.2s",

  "&:hover": {
    borderColor: `color-mix(in srgb, ${theme.color.chip} 60%, transparent)`,
    transform: "translateY(-2px)",
  },

  "& b": {
    color: theme.color.text,
    fontWeight: 700,
  },
}));

export const LearnIcon = styled.img`
  width: 15px;
  height: 15px;
  display: block;
`;

export const SkillGrid = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

export const SkillCard = styled.div(({ theme }) => ({
  border: `1px solid ${theme.color.border}`,
  borderRadius: 14,
  padding: "20px 22px",
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  transition: "border-color 0.2s",

  "&:hover": {
    borderColor: `color-mix(in srgb, ${theme.color.chip} 35%, transparent)`,
  },
}));

export const SkillCat = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 800,
  color: theme.color.chip,
  letterSpacing: "0.1em",
  marginBottom: 14,
}));

export const IconRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

export const IconCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 56px;
`;

export const IconImg = styled.img`
  width: 26px;
  height: 26px;
`;

export const IconLabel = styled.span(({ theme }) => ({
  fontSize: 10,
  color: theme.color.textSecondary,
  textAlign: "center",
}));

export const SkillDescWrap = styled.div`
  margin-top: 14px;
  padding: 0 4px;
`;

export const SkillDescTitle = styled.div(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  color: theme.color.text,
}));

export const SkillDescText = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 3,
  lineHeight: 1.6,
}));
