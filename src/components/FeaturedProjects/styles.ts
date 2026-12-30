import styled from "@emotion/styled";
import { Link } from "react-router-dom";

import { MOBILE } from "../../styles/breakpoints";

import BaseSectionTitle from "../SectionTitle";

export const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 8px;
`;

export const SectionTitle = styled(BaseSectionTitle)`
  font-size: 13px;
`;

export const MoreLink = styled(Link)(({ theme }) => ({
  fontSize: 13,
  color: theme.color.textSecondary,
  transition: "color .2s",

  "&:hover": {
    color: theme.color.chip,
  },
}));

export const Cards = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;

  ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled(Link)(({ theme }) => ({
  display: "block",
  border: `1px solid ${theme.color.border}`,
  borderRadius: 16,
  overflow: "hidden",
  background: `color-mix(in srgb, ${theme.color.surface} 60%, transparent)`,
  transition: "transform .25s, border-color .25s",

  "&:hover": {
    transform: "translateY(-4px)",
    borderColor: `color-mix(in srgb, ${theme.color.chip} 40%, ${theme.color.border})`,
  },
}));

export const Thumb = styled.div<{ image?: string; gradient?: string }>(
  ({ image, gradient }) => ({
    height: 130,
    position: "relative",
    background: image
      ? `url(${image}) center / cover no-repeat`
      : (gradient ?? "linear-gradient(135deg, #4f46e5, #2dd4bf)"),

    "&::after": {
      content: '""',
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, transparent 55%, rgba(9,9,11,.55))",
    },
  }),
);

export const CardBody = styled.div`
  padding: 16px 18px 18px;
`;

export const CardTitle = styled.div(({ theme }) => ({
  fontSize: 16,
  fontWeight: 700,
  color: theme.color.text,
}));

export const CardDesc = styled.div(({ theme }) => ({
  fontSize: 12,
  color: theme.color.textSecondary,
  marginTop: 5,
  lineHeight: 1.5,
}));

export const CardMeta = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginTop: 12,
  fontSize: 11,
  color: theme.color.textSecondary,

  "& b": {
    color: theme.color.chip,
    fontWeight: 700,
  },
}));
