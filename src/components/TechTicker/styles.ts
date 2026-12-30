import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { Link } from "react-router-dom";

import { SMALL } from "../../styles/breakpoints";

export const scroll = keyframes`
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
`;

export const Item = styled.span`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 40px;
  white-space: nowrap;
  cursor: default;
`;

export const Icon = styled.img`
  height: 24px;
  width: auto;
  display: block;
  flex-shrink: 0;
`;

export const Name = styled.span`
  font-family:
    "Pretendard Variable",
    Pretendard,
    "Pretendard JP",
    system-ui,
    sans-serif;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.color.text};

  ${SMALL} {
    font-size: 17px;
  }
`;

export const Category = styled.span(({ theme }) => ({
  fontFamily:
    '"Pretendard Variable", Pretendard, "Pretendard JP", system-ui, sans-serif',
  fontSize: 12,
  color: theme.color.textSecondary,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
}));

export const CopyGroup = styled.div`
  display: flex;
  flex-shrink: 0;
`;

export const Track = styled.div<{ duration: number }>`
  display: flex;
  width: max-content;
  animation: ${scroll} ${({ duration }) => duration}s linear infinite;
  will-change: transform;
`;

export const Veil = styled(Link)(({ theme }) => ({
  position: "absolute",
  inset: 0,
  zIndex: 3,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0,
  pointerEvents: "none",
  transition: "opacity 0.4s ease",
  fontSize: 15,
  fontWeight: 500,
  color: theme.color.text,
  letterSpacing: "0.02em",
  whiteSpace: "nowrap",
  textDecoration: "none",

  "& b": {
    color: theme.color.chip,
    fontWeight: 700,
  },
}));

export const MaskView = styled.div`
  overflow: hidden;
  mask-image: linear-gradient(
    to right,
    transparent,
    #000 12%,
    #000 88%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    #000 12%,
    #000 88%,
    transparent
  );
`;

export const FxWrap = styled.div`
  padding: 16px 0;
  margin: -16px 0;
  transition:
    filter 0.4s ease,
    opacity 0.4s ease;
`;

export const Strip = styled.div`
  position: relative;
  width: 100%;
  padding: 60px 0;
  overflow: hidden;
  border-radius: 18px;
  cursor: default;

  &:hover {
    .tt-track {
      animation-play-state: paused;
    }

    .tt-mask {
      filter: blur(4px) grayscale(1);
      opacity: 0.55;
    }

    .tt-veil {
      opacity: 1;
    }
  }

  ${SMALL} {
    padding: 24px 0;
  }
`;
