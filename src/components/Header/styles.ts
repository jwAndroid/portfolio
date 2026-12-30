import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdBrightness3, MdBrightness4 } from "react-icons/md";

import { SMALL } from "../../styles/breakpoints";

export const HeaderContainer = styled.header<{ isVisible: boolean }>(
  ({ theme, isVisible }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    height: "70px",
    padding: "0 20px",
    top: 0,
    zIndex: 1000,
    backdropFilter: "blur(14px) saturate(160%)",
    WebkitBackdropFilter: "blur(14px) saturate(160%)",
    borderBottomColor: theme.color.border,
    borderBottomWidth: "1px",
    borderBottomStyle: "solid",

    transform: isVisible ? "translateY(0)" : "translateY(-100%)",
    transition: "transform 0.3s ease",
  }),
);

export const NavigationContainer = styled.nav({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 20,
});

export const NavigationItem = styled(Link)(({ theme }) => ({
  fontSize: "14px",
  color: theme.color.text,
  padding: "0 10px",
  cursor: "pointer",
  textDecoration: "none",

  "&:hover": {
    opacity: 0.5,
    transition: "0.3s",
  },

  [SMALL]: {
    display: "none",
  },
}));

export const MenuButton = styled(GiHamburgerMenu)(({ theme }) => ({
  color: theme.color.text,
  cursor: "pointer",
}));

export const MenuBox = styled.div({
  display: "flex",
  flexDirection: "column",
  position: "absolute",
  width: "100%",
  height: "40vh",
  top: "70px",
  right: 0,
  paddingTop: "20px",

  background: "rgba(255, 255, 255, 0.25)",

  borderBottom: "1px solid rgba(255, 255, 255, 0.25)",
  borderRadius: "0 0 16px 16px",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
});

export const MenuText = styled(Link)(({ theme }) => ({
  fontSize: "18px",
  color: theme.color.text,
  padding: "20px 10px",
  cursor: "pointer",
  fontWeight: 600,
  textDecoration: "none",
  transition: "background 0.3s",

  "&:hover": {
    background: "rgba(255, 255, 255, 0.15)",
  },
}));

export const ActionContainer = styled.div({
  display: "flex",
  margin: "0px 0px 0px 10px",
});

export const ButtonContainer = styled.div<{
  marginRight?: string;
}>(({ marginRight }) => ({
  display: "flex",
  marginRight,
  alignItems: "center",
  marginTop: "5px",
  marginBottom: "5px",
  cursor: "pointer",

  "&:hover": {
    opacity: 0.5,
    transition: "0.3s",
  },
}));

export const Sun = styled(MdBrightness4)(({ theme }) => ({
  color: theme.color.text,
  cursor: "pointer",
  fontSize: "20px",
}));

export const Luna = styled(MdBrightness3)(({ theme }) => ({
  color: theme.color.text,
  cursor: "pointer",
  fontSize: "20px",
}));

export const LanguageText = styled.h2({
  fontSize: "12px",
  caretColor: "transparent",
});

export const LanguageWrapper = styled.div({
  position: "relative",
});

export const LanguageMenu = styled.div<{ isOpen: boolean }>(({ theme, isOpen }) => ({
  position: "absolute",
  top: "calc(100% + 8px)",
  right: 0,
  minWidth: "80px",
  padding: "6px",
  borderRadius: "8px",
  backgroundColor: theme.color.surface,
  boxShadow: `0 4px 12px ${theme.color.border}`,

  opacity: isOpen ? 1 : 0,
  transform: isOpen ? "translateY(0)" : "translateY(-6px)",
  visibility: isOpen ? "visible" : "hidden",
  pointerEvents: isOpen ? "auto" : "none",

  transition: "opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease",

  zIndex: 1001,
}));

export const LanguageItem = styled.button(({ theme }) => ({
  display: "block",
  width: "100%",
  padding: "8px 12px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "transparent",
  color: theme.color.text,
  fontSize: "12px",
  textAlign: "left",
  cursor: "pointer",

  "&:hover": {
    backgroundColor: theme.color.background,
  },
}));
