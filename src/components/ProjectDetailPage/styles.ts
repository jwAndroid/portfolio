import styled from "@emotion/styled";

import { SMALL } from "../../styles/breakpoints";

import BaseContainer from "../Container";

export const Container = styled(BaseContainer)`
  max-width: 960px;
  padding: 40px 20px 80px;
`;

export const RevealBox = styled.div<{ visible: boolean }>`
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  transform: translateY(${({ visible }) => (visible ? 0 : "20px")});
  transition:
    opacity 0.5s ease,
    transform 0.5s ease;
`;

export const Hero = styled.div`
  aspect-ratio: 16 / 8;
  margin-bottom: 36px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #0d9488 100%);
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
`;

export const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
`;

export const Badge = styled.span`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.yellow};
  border: 1px solid ${({ theme }) => theme.color.yellow};
  padding: 3px 10px;
  border-radius: 999px;
`;

export const Period = styled.span`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 13px;
`;

export const Title = styled.h1`
  font-size: 36px;
  line-height: 1.25;
  margin-bottom: 20px;

  ${SMALL} {
    font-size: 26px;
  }
`;

export const Lead = styled.p`
  font-size: 17px;
  color: ${({ theme }) => theme.color.text};
  line-height: 1.7;
  margin-bottom: 28px;
`;

export const InfoStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  margin-bottom: 64px;
  overflow: hidden;

  & > div {
    padding: 18px 22px;
  }
  & > div + div {
    border-left: 1px solid ${({ theme }) => theme.color.border};
  }

  ${SMALL} {
    grid-template-columns: 1fr;
    & > div + div {
      border-left: none;
      border-top: 1px solid ${({ theme }) => theme.color.border};
    }
  }
`;

export const InfoKey = styled.div`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-bottom: 6px;
`;

export const InfoValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
`;

export const Section = styled.section`
  margin-bottom: 64px;

  h2 {
    margin-bottom: 14px;
  }

  p {
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 15px;
    line-height: 1.75;
  }
  p + p {
    margin-top: 12px;
  }
`;

export const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 20px;

  li {
    display: flex;
    gap: 10px;
    align-items: baseline;
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 14px;
    line-height: 1.6;
  }
  li::before {
    content: "▸";
    color: ${({ theme }) => theme.color.chip};
    flex-shrink: 0;
  }

  ${SMALL} {
    grid-template-columns: 1fr;
  }
`;

export const PSTable = styled.div`
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  overflow: hidden;
`;

export const PSRow = styled.div`
  display: grid;
  grid-template-columns: 120px 1fr;

  & + & {
    border-top: 1px solid ${({ theme }) => theme.color.border};
  }

  ${SMALL} {
    grid-template-columns: 1fr;
  }
`;

export const PSKey = styled.div<{ alt?: boolean }>`
  padding: 20px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme, alt }) => (alt ? "#a5b4fc" : theme.color.chip)};
  border-right: 1px solid ${({ theme }) => theme.color.border};
  display: flex;
  align-items: flex-start;

  ${SMALL} {
    border-right: none;
    padding-bottom: 6px;
  }
`;

export const PSValue = styled.div`
  padding: 20px;
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 14px;
  line-height: 1.7;

  b {
    color: ${({ theme }) => theme.color.text};
    font-weight: 700;
  }
`;

export const Metrics = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  ${SMALL} {
    grid-template-columns: 1fr;
  }
`;

export const MetricCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  padding: 22px;
`;

export const MetricNum = styled.div`
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.color.chip};
`;

export const MetricLabel = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-top: 6px;
  line-height: 1.5;
`;

export const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: ${({ theme }) => theme.color.text};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 999px;
  padding: 5px 12px;
`;

export const ChipIcon = styled.img`
  width: 14px;
  height: 14px;
  display: block;
`;

export const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`;

export const Gallery = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  margin: 0 -20px;
  padding: 0 20px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Shot = styled.div<{ bg: string }>`
  flex: 0 0 68%;
  aspect-ratio: 16 / 10;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg};
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  scroll-snap-align: start;
  cursor: zoom-in;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.color.chip};
  }

  ${SMALL} {
    flex-basis: 82%;
  }
`;

export const ArrowBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.color.border};
  background: transparent;
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  outline: none;
  transition:
    color 0.2s,
    border-color 0.2s;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.color.chip};
    border-color: ${({ theme }) => theme.color.chip};
  }
  & + & {
    margin-left: 8px;
  }
`;

export const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.color.border};
  margin: 56px 0;
`;

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const PrimaryButton = styled(Button)`
  background: ${({ theme }) => theme.color.primary};
  color: #fff;

  &:hover {
    box-shadow: 0 8px 24px rgba(79, 70, 229, 0.4);
  }
`;

export const GhostButton = styled(Button)`
  color: ${({ theme }) => theme.color.textSecondary};
  border: 1px solid ${({ theme }) => theme.color.border};

  &:hover {
    color: ${({ theme }) => theme.color.text};
    border-color: ${({ theme }) => theme.color.textSecondary};
  }
`;

export const PNav = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 44px;

  ${SMALL} {
    grid-template-columns: 1fr;
  }
`;

export const PNavCard = styled.div<{ right?: boolean }>`
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 14px;
  padding: 18px 22px;
  cursor: pointer;
  text-align: ${({ right }) => (right ? "right" : "left")};
  transition:
    border-color 0.2s,
    transform 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.color.chip};
    transform: translateY(-2px);
  }
`;

export const PNavDir = styled.div`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.textSecondary};
  margin-bottom: 6px;
`;

export const PNavTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
`;

export const Back = styled.span`
  display: inline-block;
  margin-top: 28px;
  font-size: 13px;
  color: ${({ theme }) => theme.color.textSecondary};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.color.chip};
  }
`;

/* ---------- lightbox ---------- */
export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
  outline: none;
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

export const LightboxShot = styled.div<{ bg: string }>`
  width: min(960px, 84vw);
  aspect-ratio: 16 / 10;
  border-radius: 14px;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg};
  color: rgba(255, 255, 255, 0.7);
  font-size: 15px;
`;

export const LbBtn = styled.button`
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.color.border};
  background: rgba(24, 24, 27, 0.8);
  color: ${({ theme }) => theme.color.text};
  font-size: 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  outline: none;
  transition:
    color 0.2s,
    border-color 0.2s;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.color.chip};
    border-color: ${({ theme }) => theme.color.chip};
  }
`;

export const LbClose = styled(LbBtn)`
  top: 20px;
  right: 20px;
`;

export const LbPrev = styled(LbBtn)`
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
`;

export const LbNext = styled(LbBtn)`
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
`;

export const LbCount = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  color: ${({ theme }) => theme.color.textSecondary};
`;
