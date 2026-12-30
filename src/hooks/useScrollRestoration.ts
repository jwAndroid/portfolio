import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const positions = new Map<string, number>();

export default function useScrollRestoration() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const pathnameRef = useRef(pathname);

  // 현재 경로의 스크롤 위치를 계속 기록
  useEffect(() => {
    pathnameRef.current = pathname;
    const onScroll = () => {
      positions.set(pathnameRef.current, window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (navigationType !== "POP") {
      window.scrollTo(0, 0);
      return undefined;
    }

    /**
     * TODO: react-router v6.4+의 데이터 라우터(createBrowserRouter)에 내장 <ScrollRestoration> — 라우터를 통째로 교체
     */
    const y = positions.get(pathname) ?? 0;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const restore = () => {
      window.scrollTo(0, y);
      tries += 1;
      if (Math.abs(window.scrollY - y) > 1 && tries < 10) {
        timer = setTimeout(restore, 50);
      }
    };
    timer = setTimeout(restore, 0);

    return () => clearTimeout(timer);
  }, [pathname, navigationType]);
}
