import styled from "@emotion/styled";
import type { Theme } from "@emotion/react";

import { SMALL, TABLET } from "../styles/breakpoints";

export const muted = (theme: Theme, ratio = 0.6) =>
  `color-mix(in srgb, ${theme.color.textSecondary} ${ratio * 100}%, transparent)`;

export const Wrap = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 80px 32px 100px;

  ${TABLET} {
    padding: 48px 20px 80px;
  }
`;

export const PageTitle = styled.h1(({ theme }) => ({
  margin: 0,
  fontSize: 32,
  color: theme.color.text,
}));

export const PageSub = styled.p(({ theme }) => ({
  color: theme.color.textSecondary,
  fontSize: 15,
  margin: "8px 0 48px",
}));

export const Head = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
  margin-bottom: 44px;
  flex-wrap: wrap;

  ${SMALL} {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
`;

export const Photo = styled.div(({ theme }) => ({
  width: 120,
  height: 120,
  borderRadius: 24,
  flexShrink: 0,
  overflow: "hidden",
  background: `linear-gradient(135deg, ${theme.color.primary}, ${theme.color.chip})`,
  boxShadow: "0 16px 40px -12px rgba(79,70,229,.4)",

  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
}));

export const Name = styled.h1(({ theme }) => ({
  margin: 0,
  fontSize: "clamp(34px, 4.5vw, 50px)",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  lineHeight: 1.05,
  color: theme.color.text,

  "& .en": {
    fontSize: "0.45em",
    color: muted(theme, 0.7),
    fontWeight: 600,
  },
}));

export const Role = styled.div(({ theme }) => ({
  marginTop: 8,
  fontSize: 16,
  color: theme.color.chip,
  fontWeight: 600,
}));

export const PdfButton = styled.button(({ theme }) => ({
  marginLeft: "auto",
  alignSelf: "center",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "10px 16px",
  borderRadius: 12,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: "inherit",
  color: theme.color.textSecondary,
  cursor: "pointer",
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  transition: "color .2s, border-color .2s, transform .2s",
  whiteSpace: "nowrap",

  "&:hover": {
    color: theme.color.text,
    borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
    transform: "translateY(-1px)",
  },

  [SMALL]: {
    marginLeft: 0,
    alignSelf: "flex-start",
  },
}));

export const Metrics = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 56px;

  ${TABLET} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const Metric = styled.div(({ theme }) => ({
  padding: "26px 24px",
  borderRadius: 18,
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 55%, transparent)`,
  backdropFilter: "blur(14px)",
  position: "relative",
  overflow: "hidden",

  "&::after": {
    content: '""',
    position: "absolute",
    top: "-40%",
    right: "-20%",
    width: 140,
    height: 140,
    borderRadius: "50%",
    background: `radial-gradient(circle, color-mix(in srgb, ${theme.color.primary} 16%, transparent), transparent 70%)`,
  },

  "& .v": {
    fontSize: 38,
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    color: theme.color.text,

    "& em": {
      fontStyle: "normal",
      color: theme.color.chip,
    },
  },

  "& .l": {
    fontSize: 12,
    color: muted(theme, 0.75),
    marginTop: 10,
    letterSpacing: "0.04em",
  },

  "& .s": {
    fontSize: 11,
    color: muted(theme, 0.75),
    marginTop: 4,
  },

  [SMALL]: {
    padding: 20,

    "& .v": {
      fontSize: 30,
    },
  },
}));

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 48px;
  align-items: start;

  ${TABLET} {
    grid-template-columns: 1fr;
  }
`;

export const Side = styled.aside`
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
  gap: 32px;

  ${TABLET} {
    position: static;
  }
`;

export const InfoRow = styled.div(({ theme }) => ({
  display: "flex",
  gap: 12,
  padding: "14px 0",
  borderBottom: `1px solid ${theme.color.border}`,
  fontSize: 13,

  "&:last-child": {
    borderBottom: 0,
  },

  "& .k": {
    color: muted(theme),
    fontSize: 11,
    letterSpacing: "0.06em",
    paddingTop: 2,
    flexShrink: 0,
    width: 88,
  },

  "& .v": {
    fontWeight: 600,
    fontSize: 13,
    color: theme.color.text,
  },
}));

export const MiniTitle = styled.div(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: theme.color.chip,
  marginBottom: 6,
}));

export const Cert = styled.div(({ theme }) => ({
  fontSize: 13,
  padding: "13px 0",
  borderBottom: `1px solid ${theme.color.border}`,

  "&:last-child": {
    borderBottom: 0,
  },

  "& .t": {
    fontWeight: 600,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    color: theme.color.text,
  },

  "& .y": {
    fontSize: 11,
    color: muted(theme),
    flexShrink: 0,
  },

  "& .badge": {
    flexShrink: 0,
    fontSize: 10,
    fontWeight: 700,
    padding: "2px 8px",
    borderRadius: 999,
    border: `1px solid ${theme.color.border}`,
    color: muted(theme),

    "&.prog": {
      color: theme.color.chip,
      borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
    },
  },

  "& .d": {
    fontSize: 11,
    color: muted(theme),
    marginTop: 2,
  },
}));

export const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: 56px;
  min-width: 0;
`;

export const SectionNum = styled.div(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.15em",
  color: theme.color.chip,
  marginBottom: 6,
}));

export const SectionTitle = styled.div(({ theme }) => ({
  fontSize: 15,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: `color-mix(in srgb, ${theme.color.chip} 45%, ${theme.color.text})`,
  marginBottom: 20,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",

  "& .count": {
    fontSize: 11,
    color: muted(theme),
    letterSpacing: 0,
  },
}));

export const Prose = styled.p(({ theme }) => ({
  fontSize: 15,
  lineHeight: 1.9,
  color: theme.color.textSecondary,
  margin: "20px 0 0",

  "& b": {
    color: theme.color.text,
    fontWeight: 600,
  },
}));

export const Quote = styled.p(({ theme }) => ({
  margin: 0,
  borderLeft: `3px solid ${theme.color.chip}`,
  padding: "4px 0 4px 24px",
  fontSize: 17,
  lineHeight: 1.9,
  color: theme.color.text,
  fontWeight: 500,
}));

/* 경력기술서 타임라인 */
export const Exp = styled.div(({ theme }) => ({
  position: "relative",
  paddingLeft: 28,

  "&::before": {
    content: '""',
    position: "absolute",
    left: 5,
    top: 8,
    bottom: 8,
    width: 1,
    background: `linear-gradient(${theme.color.border}, transparent)`,
  },
}));

export const ExpItem = styled.div`
  position: relative;
`;

export const ExpDot = styled.span(({ theme }) => ({
  position: "absolute",
  left: -27,
  top: 22,
  width: 9,
  height: 9,
  borderRadius: "50%",
  background: theme.color.background,
  border: `2px solid ${theme.color.chip}`,
  zIndex: 1,
}));

export const ExpHead = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: 14,
  padding: "14px 12px",
  margin: "0 -12px",
  borderRadius: 10,
  cursor: "pointer",
  userSelect: "none",
  transition: "background .2s",

  "&:hover": {
    background: `color-mix(in srgb, ${theme.color.surface} 50%, transparent)`,
  },
}));

export const HeadMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
`;

export const ExpPeriod = styled.span(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  color: theme.color.chip,
  letterSpacing: "0.05em",
}));

export const ExpRole = styled.span(({ theme }) => ({
  fontSize: 16,
  fontWeight: 700,
  color: theme.color.text,
}));

export const ExpCo = styled.span(({ theme }) => ({
  fontSize: 13,
  color: muted(theme),
  marginTop: 2,
}));

export const Chev = styled.span<{ $open: boolean }>(({ theme }) => ({
  flexShrink: 0,
  marginTop: 4,
  color: muted(theme),
  fontSize: 14,
  transition: "transform .25s",
  transform: ({ $open }) => ($open ? "rotate(180deg)" : "none"),
}));

export const ExpBody = styled.ul<{ $open: boolean }>(({ theme, $open }) => ({
  display: $open ? "block" : "none",
  margin: 0,
  padding: "0 12px 24px 0",
  listStyle: "none",
  fontSize: 14,
  color: theme.color.textSecondary,
  lineHeight: 1.7,

  "& li": {
    marginLeft: 18,
    marginBottom: 4,
    paddingLeft: 14,
    position: "relative",

    "&::before": {
      content: '""',
      position: "absolute",
      left: 0,
      top: "0.65em",
      width: 5,
      height: 5,
      borderRadius: "50%",
      background: theme.color.chip,
    },

    "& b": {
      color: theme.color.text,
    },
  },
}));

/* 대표 프로젝트 캐러셀 */
export const ProjCarousel = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 4px 0 16px;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const ProjCard = styled.div(({ theme }) => ({
  flex: "0 0 230px",
  scrollSnapAlign: "start",
  padding: "16px 18px",
  borderRadius: 14,
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  transition: "transform .2s, border-color .2s",

  "&:hover": {
    transform: "translateY(-2px)",
    borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
  },

  "& .name": {
    fontSize: 14,
    fontWeight: 700,
    color: theme.color.text,
    marginBottom: 6,
  },

  "& .meta": {
    fontSize: 11,
    color: muted(theme),
    lineHeight: 1.7,
  },
}));

export const TitleLink = styled.a(({ theme }) => ({
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: 0,
  textTransform: "none",
  color: theme.color.chip,
  textDecoration: "none",

  "&:hover": {
    textDecoration: "underline",
  },
}));

/* 기술 스택 캐러셀 */
export const StackCarousel = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 4px 0 16px;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Stack = styled.div(({ theme }) => ({
  flex: "0 0 240px",
  scrollSnapAlign: "start",
  padding: 18,
  borderRadius: 14,
  border: `1px solid ${theme.color.border}`,
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,

  "& .cat": {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: theme.color.chip,
    marginBottom: 10,
  },

  "& .items": {
    fontSize: 13,
    color: theme.color.textSecondary,
    lineHeight: 1.8,
  },
}));

/* 학습/예정 리스트 */
export const LearnList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const LearnItem = styled.div(({ theme }) => ({
  display: "flex",
  gap: 16,
  alignItems: "flex-start",
  padding: "14px 0",
  borderBottom: `1px solid ${theme.color.border}`,

  "&:last-child": {
    borderBottom: 0,
  },
}));

export const LearnDot = styled.span<{ $plan?: boolean }>(({ theme, $plan }) => ({
  flexShrink: 0,
  width: 8,
  height: 8,
  borderRadius: "50%",
  marginTop: 6,
  background: $plan ? muted(theme) : theme.color.chip,
  boxShadow: $plan
    ? "none"
    : `0 0 8px color-mix(in srgb, ${theme.color.chip} 60%, transparent)`,
}));

export const LearnBody = styled.div`
  flex: 1;
  min-width: 0;
`;

export const LearnTitle = styled.div(({ theme }) => ({
  fontSize: 14,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  gap: 10,
  color: theme.color.text,
}));

export const Badge = styled.span<{ $plan?: boolean }>(({ theme, $plan }) => ({
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.05em",
  padding: "2px 8px",
  borderRadius: 999,
  border: $plan
    ? `1px solid ${theme.color.border}`
    : `1px solid color-mix(in srgb, ${theme.color.chip} 40%, transparent)`,
  color: $plan ? muted(theme) : theme.color.chip,
}));

export const LearnDesc = styled.div(({ theme }) => ({
  fontSize: 13,
  color: theme.color.textSecondary,
  lineHeight: 1.6,
  marginTop: 4,

  "& b": {
    color: theme.color.text,
    fontWeight: 600,
  },
}));

/* 활동 */
export const ActRow = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  padding: "14px 0",
  borderBottom: `1px solid ${theme.color.border}`,
  fontSize: 14,

  "&:last-child": {
    borderBottom: 0,
  },

  "& .l": {
    color: theme.color.textSecondary,

    "& b": {
      color: theme.color.text,
    },
  },

  "& .r": {
    fontSize: 12,
    color: theme.color.chip,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
}));
