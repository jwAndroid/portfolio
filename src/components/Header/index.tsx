import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MdArrowDropDown } from "react-icons/md";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { usePointerDownOutside, useWindowEffect } from "../../hooks";
import { toggleTheme } from "../../redux/app/slice";
import { en, jp, ko, Language } from "../../i18n";
import Logo from "../Logo";

import { navLinks } from "./data";
import {
  ActionContainer,
  ButtonContainer,
  HeaderContainer,
  LanguageItem,
  LanguageMenu,
  LanguageText,
  LanguageWrapper,
  Luna,
  MenuBox,
  MenuButton,
  MenuText,
  NavigationContainer,
  NavigationItem,
  Sun,
} from "./styles";

function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { windowWidth } = useWindowEffect();

  const mode = useAppSelector((state) => state.app.mode);

  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isMore, setIsMore] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [language, setLanguage] = useState(
    () => localStorage.getItem("language") ?? "ko",
  );

  const languageRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0) {
        setIsHeaderVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY.current) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  usePointerDownOutside(languageRef, () => {
    setIsLanguageOpen(false);
  });

  useEffect(() => {
    if (windowWidth >= 640) {
      setIsMore(false);
    }
  }, [windowWidth]);

  const onClickMenu = useCallback(() => {
    setIsMore((prev) => !prev);
  }, []);

  const onToggleTheme = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const onChangeLanguage = useCallback(
    async (language: Language) => {
      try {
        await i18n.changeLanguage(language);
        localStorage.setItem("language", language);
        setLanguage(language);
        setIsLanguageOpen(false);
      } catch (error) {
        console.error("changing language error");
      }
    },
    [i18n],
  );

  return (
    <HeaderContainer isVisible={isHeaderVisible}>
      {windowWidth >= 640 ? (
        <Logo fontSize={30} onClick={() => navigate("/")}>
          JW
        </Logo>
      ) : (
        <MenuButton size={20} onClick={onClickMenu} />
      )}

      <ActionContainer>
        <NavigationContainer>
          {navLinks.map((route) => (
            <NavigationItem key={route.routeName} to={route.routeName}>
              {t(route.name)}
            </NavigationItem>
          ))}
        </NavigationContainer>

        <ButtonContainer marginRight="16px" onClick={onToggleTheme}>
          {mode === "dark" ? <Sun /> : <Luna />}
        </ButtonContainer>

        <LanguageWrapper ref={languageRef}>
          <ButtonContainer onClick={() => setIsLanguageOpen((prev) => !prev)}>
            <LanguageText>{language.toUpperCase()}</LanguageText>
            <MdArrowDropDown />
          </ButtonContainer>

          <LanguageMenu isOpen={isLanguageOpen}>
            <LanguageItem onClick={() => onChangeLanguage("ko")}>
              {ko.toUpperCase()}
            </LanguageItem>

            <LanguageItem onClick={() => onChangeLanguage("en")}>
              {en.toUpperCase()}
            </LanguageItem>

            <LanguageItem onClick={() => onChangeLanguage("jp")}>
              {jp.toUpperCase()}
            </LanguageItem>
          </LanguageMenu>
        </LanguageWrapper>
      </ActionContainer>

      {isMore && (
        <MenuBox>
          {navLinks.map((route) => (
            <MenuText
              key={route.routeName}
              to={route.routeName}
              onClick={() => setIsMore(false)}
            >
              {t(route.name)}
            </MenuText>
          ))}
        </MenuBox>
      )}
    </HeaderContainer>
  );
}

export default memo(Header);
