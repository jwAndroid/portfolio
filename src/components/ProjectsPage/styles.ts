import { css } from "@emotion/react";
import type { Theme } from "@emotion/react";
import styled from "@emotion/styled";
import { Link } from "react-router-dom";

import { MOBILE } from "../../styles/breakpoints";

import BaseContainer from "../Container";
import BaseSectionTitle from "../SectionTitle";

import type { RevealProps } from "./types";

export const Container = styled(BaseContainer)`
  padding: 80px 32px 100px;

  ${MOBILE} {
    padding: 48px 20px 80px;
  }
`;

export const Title = styled.h1`
  font-size: 32px;
  margin: 0;
`;

export const Subtitle = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  margin: 8px 0 48px;
`;

export const SectionTitle = styled(BaseSectionTitle)`
  font-size: 13px;
  margin: 72px 0 18px;

  span {
    color: ${({ theme }) => theme.color.textSecondary};
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
    font-size: 12px;
  }
`;

// 등장 애니메이션은 transform, hover 이동은 translate 를 써서 서로 덮어쓰지 않게 합니다.
export const cardBase = ({ visible, theme }: RevealProps & { theme: Theme }) => css`
  display: block;
  overflow: hidden;
  background: ${theme.color.surface};
  border: 1px solid ${theme.color.border};
  color: inherit;
  text-decoration: none;
  opacity: ${visible ? 1 : 0};
  transform: translateY(${visible ? 0 : "24px"});
  transition:
    opacity 0.5s ease,
    transform 0.5s ease,
    translate 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    translate: 0 -4px;
  }
`;

export const isNotVisibleProp = (prop: string) => prop !== "visible";

export const FeaturedCard = styled(Link, {
  shouldForwardProp: isNotVisibleProp,
})<RevealProps>`
  ${cardBase};
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  border-radius: 20px;
  margin-bottom: 40px;

  &:hover {
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6);
  }
  &:hover img {
    transform: scale(1.04);
  }

  ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled(Link, { shouldForwardProp: isNotVisibleProp })<RevealProps>`
  ${cardBase};
  border-radius: 18px;

  &:hover {
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
    border-color: ${({ theme }) => theme.color.chip};
  }
  &:hover img {
    transform: scale(1.05);
  }
`;

export const Thumb = styled.div`
  aspect-ratio: 16 / 9;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }
`;

export const Placeholder = styled.div<{ bg: string; fg: string; size?: string }>`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg};
  color: ${({ fg }) => fg};
  font-size: ${({ size }) => size || "13px"};
`;

export const FeaturedBody = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;

  h2 {
    font-size: 26px;
  }
  p {
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 14px;
    line-height: 1.6;
  }
`;

export const Badge = styled.span`
  align-self: flex-start;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.yellow};
  border: 1px solid ${({ theme }) => theme.color.yellow};
  padding: 3px 10px;
  border-radius: 999px;
`;

export const CardBody = styled.div`
  padding: 20px 22px;

  h3 {
    font-size: 19px;
    margin-bottom: 8px;
  }
`;

export const Desc = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 13px;
  line-height: 1.6;
  min-height: 40px;
`;

export const ChipList = styled.div<{ spacing?: string }>`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: ${({ spacing = "14px" }) => spacing};
`;

export const Chip = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.color.chip};
  border: 1px solid ${({ theme }) => theme.color.chip};
  border-radius: 999px;
  padding: 3px 10px;
  opacity: 0.85;
`;

export const Go = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.color.chip};
  font-weight: 700;
`;

export const ActList = styled.div`
  border-top: 1px solid ${({ theme }) => theme.color.border};
`;

export const ActRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: padding-left 0.2s ease;

  &:hover {
    padding-left: 8px;
  }
`;

export const ActIcon = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid ${({ theme }) => theme.color.border};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: ${({ theme }) => theme.color.chip};
  flex-shrink: 0;
`;

export const ActLabel = styled.span`
  flex: 1;
  font-size: 14px;

  b {
    font-weight: 700;
  }
  span {
    color: ${({ theme }) => theme.color.textSecondary};
  }
`;

export const ActRight = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.color.chip};
  font-weight: 600;
`;
