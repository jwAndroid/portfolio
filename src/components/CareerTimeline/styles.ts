import styled from "@emotion/styled";

import { MOBILE } from "../../styles/breakpoints";

export const Section = styled.section`
  padding: 56px 0;
`;

export const Flow = styled.div`
  margin-top: 48px;
  position: relative;

  & + & {
    margin-top: 56px;
  }
`;

export const FlowLine = styled.div<{ dir: "past" | "now" }>(({ theme, dir }) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: 5,
  height: 2,
  borderRadius: 2,
  background:
    dir === "past"
      ? `linear-gradient(90deg, ${theme.color.border}, ${theme.color.chip})`
      : `linear-gradient(90deg, ${theme.color.chip}, ${theme.color.primary})`,

  [MOBILE]: {
    left: 5,
    right: "auto",
    top: 8,
    bottom: 0,
    width: 2,
    height: "auto",
    background:
      dir === "past"
        ? `linear-gradient(180deg, ${theme.color.border}, ${theme.color.chip})`
        : `linear-gradient(180deg, ${theme.color.chip}, ${theme.color.primary})`,
  },
}));

export const FlowItems = styled.div<{ cols: number }>(({ cols }) => ({
  display: "grid",
  gridTemplateColumns: `repeat(${cols}, 1fr)`,

  [MOBILE]: {
    gridTemplateColumns: "1fr",
    gap: 24,
  },
}));

export const FlowItem = styled.div<{ now?: boolean }>(({ theme, now }) => ({
  position: "relative",
  paddingTop: 30,
  paddingRight: 28,

  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: 0,
    width: 11,
    height: 11,
    borderRadius: "50%",
    background: now ? theme.color.chip : theme.color.background,
    border: `2px solid ${theme.color.chip}`,
    ...(now && {
      boxShadow: `0 0 0 5px color-mix(in srgb, ${theme.color.chip} 18%, transparent)`,
    }),
  },

  [MOBILE]: {
    paddingTop: 0,
    paddingRight: 0,
    paddingLeft: 24,

    "&::before": {
      top: 4,
    },
  },
}));

export const ItemYear = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  color: theme.color.chip,
  fontVariantNumeric: "tabular-nums",
}));

export const ItemRole = styled.div(({ theme }) => ({
  fontSize: 15,
  fontWeight: 700,
  color: theme.color.text,
  marginTop: 6,
}));

export const ItemDesc = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 3,
  lineHeight: 1.6,
}));
