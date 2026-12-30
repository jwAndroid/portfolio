import styled from "@emotion/styled";

import { MOBILE, SMALL, TABLET } from "../../styles/breakpoints";

import BaseContainer from "../Container";
import BaseSectionTitle from "../SectionTitle";

export const Container = styled(BaseContainer)`
  padding: 80px 32px 100px;

  ${MOBILE} {
    padding: 48px 20px 80px;
  }
`;

export const Header = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;
  flex-wrap: wrap;
`;

export const Title = styled.h1`
  font-size: 32px;
  margin: 0;
`;

export const Subtitle = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  margin: 8px 0 0;
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
`;

export const LegendItem = styled.span`
  display: flex;
  align-items: center;
  gap: 7px;
`;

export const Tabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 36px;
  flex-wrap: wrap;
`;

export const Tab = styled.button<{ active: boolean }>`
  font-size: 13px;
  font-weight: 600;
  padding: 8px 18px;
  border-radius: 999px;
  border: 1px solid
    ${({ theme, active }) => (active ? theme.color.chip : theme.color.border)};
  background: ${({ theme, active }) =>
    active ? theme.color.chip : "transparent"};
  color: ${({ theme, active }) =>
    active ? theme.color.background : theme.color.textSecondary};
  cursor: pointer;
  transition:
    color 0.2s,
    border-color 0.2s,
    background 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.color.chip};
    color: ${({ theme, active }) =>
      active ? theme.color.background : theme.color.text};
  }
`;

export const Learning = styled.div`
  margin-top: 56px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  background: ${({ theme }) => `${theme.color.chip}08`};

  ${MOBILE} {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

export const LearningTag = styled.span`
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.chip};
  flex-shrink: 0;
`;

export const LearningNames = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.color.textSecondary};

  b {
    color: ${({ theme }) => theme.color.text};
    font-weight: 600;
  }
`;

export const Section = styled.section``;

export const SectionTitle = styled(BaseSectionTitle)`
  font-size: 13px;
  margin: 48px 0 20px;

  &:first-of-type {
    margin-top: 0;
  }

  span {
    color: ${({ theme }) => theme.color.textSecondary};
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
    font-size: 12px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  ${TABLET} {
    grid-template-columns: repeat(2, 1fr);
  }
  ${SMALL} {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div<{ main?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid
    ${({ theme, main }) => (main ? theme.color.chip : theme.color.border)};
  border-radius: 16px;
  transition:
    transform 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.color.chip};
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
  }
`;

export const MainTag = styled.span`
  position: absolute;
  top: -9px;
  right: 14px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: ${({ theme }) => theme.color.chip};
  color: ${({ theme }) => theme.color.background};
  border-radius: 999px;
  padding: 3px 10px;
  box-shadow: 0 0 14px ${({ theme }) => `${theme.color.chip}73`};
`;

export const IconBox = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 11px;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.color.border};
  background: ${({ theme }) => theme.color.background};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 26px;
    height: 26px;
  }
`;

export const Name = styled.div`
  font-size: 15px;
  font-weight: 700;
`;

export const ContextTag = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-top: 3px;
`;

export const Related = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-top: 6px;
  line-height: 1.5;
`;

export const ScoreCol = styled.span`
  margin-left: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
`;

export const Dots = styled.span`
  display: flex;
  gap: 4px;
`;

export const Dot = styled.i<{ active: boolean }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ active, theme }) =>
    active ? theme.color.chip : theme.color.border};
`;

export const LevelText = styled.span`
  font-size: 10px;
  color: ${({ theme }) => theme.color.textSecondary};
  letter-spacing: 0.04em;
`;
