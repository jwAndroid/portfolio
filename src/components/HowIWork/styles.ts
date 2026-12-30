import styled from "@emotion/styled";

import { MOBILE } from "../../styles/breakpoints";

export const Section = styled.section`
  padding: 56px 0;
`;

export const Pyramid = styled.div`
  margin-top: 44px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Row = styled.div<{ cols: 1 | 2 | 3 }>(({ cols }) => ({
  display: "grid",
  gap: 14,
  gridTemplateColumns: `repeat(${cols}, 1fr)`,
  ...(cols === 2 && { padding: "0 16.5%" }),
  ...(cols === 1 && { padding: "0 33.5%" }),

  [MOBILE]: {
    gridTemplateColumns: "1fr",
    padding: 0,
  },
}));

export const Arrow = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  margin: "-6px 0",

  "&::before": {
    content: '"▽"',
    color: theme.color.chip,
    fontSize: 13,
  },

  [MOBILE]: {
    margin: "-2px 0",
  },
}));

export const Card = styled.div<{ apex?: boolean }>(({ theme, apex }) => ({
  border: `1px solid ${
    apex
      ? `color-mix(in srgb, ${theme.color.chip} 50%, transparent)`
      : theme.color.border
  }`,
  borderRadius: 14,
  padding: "16px 20px",
  background: `color-mix(in srgb, ${theme.color.surface} 45%, transparent)`,
  textAlign: "center",
}));

export const CardNum = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 800,
  color: theme.color.chip,
  fontVariantNumeric: "tabular-nums",
}));

export const CardTitle = styled.div(({ theme }) => ({
  fontSize: 15,
  fontWeight: 700,
  color: theme.color.text,
  marginTop: 5,
}));

export const CardDesc = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 3,
  lineHeight: 1.6,
}));
