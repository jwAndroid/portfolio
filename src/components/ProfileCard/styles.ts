import styled from "@emotion/styled";

import { MOBILE, SMALL } from "../../styles/breakpoints";

export const Container = styled.div`
  margin: -16px 0 0;

  ${SMALL} {
    margin: -20px 0 24px;
  }
`;

export const Card = styled.div(({ theme }) => ({
  position: "relative",
  padding: "40px 48px",
  border: `1px solid color-mix(in srgb, ${theme.color.border} 80%, transparent)`,
  borderRadius: 20,
  background: `
    radial-gradient(560px 260px at 0% 0%, color-mix(in srgb, ${theme.color.primary} 15%, transparent), transparent 65%),
    radial-gradient(420px 220px at 100% 100%, color-mix(in srgb, ${theme.color.chip} 7%, transparent), transparent 60%),
    color-mix(in srgb, ${theme.color.surface} 45%, transparent)
  `,
  boxShadow:
    "0 24px 60px -24px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06)",
  willChange: "transform",

  [MOBILE]: {
    padding: "28px 20px",
  },
}));

export const Glare = styled.div`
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

export const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  flex-wrap: wrap;
`;

export const Num = styled.div(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.15em",
  color: theme.color.chip,
}));

export const Name = styled.div(({ theme }) => ({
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

export const Role = styled.div(({ theme }) => ({
  fontSize: 15,
  color: theme.color.textSecondary,
  marginTop: 8,
}));

export const OpenBadge = styled.a(({ theme }) => ({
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

export const Body = styled.div(({ theme }) => ({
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

export const Cell = styled.div(({ theme }) => ({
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

export const Foot = styled.div(({ theme }) => ({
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
