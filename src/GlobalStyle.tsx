import { css, Global, keyframes, Theme } from "@emotion/react";

const drift = keyframes({
  "0%": { transform: "translate(0, 0) scale(1)" },
  "50%": { transform: "translate(4%, -4%) scale(1.08)" },
  "100%": { transform: "translate(-4%, 4%) scale(0.97)" },
});

const styles = (theme: Theme) => css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: ${theme.color.surface};
    color: ${theme.color.text};
    overflow-x: hidden;
    font-family:
      "Pretendard Variable",
      Pretendard,
      "Pretendard JP",
      -apple-system,
      BlinkMacSystemFont,
      system-ui,
      "Segoe UI",
      "Malgun Gothic",
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body::before {
    content: "";
    position: fixed;
    inset: -10%;
    z-index: 0;
    pointer-events: none;
    background:
      radial-gradient(
        circle at 15% 10%,
        color-mix(in srgb, ${theme.color.primary} 10%, transparent),
        transparent 45%
      ),
      radial-gradient(
        circle at 85% 20%,
        color-mix(in srgb, ${theme.color.chip} 8%, transparent),
        transparent 42%
      ),
      radial-gradient(
        circle at 75% 90%,
        color-mix(in srgb, ${theme.color.primary} 7%, transparent),
        transparent 40%
      );
    animation: ${drift} 28s ease-in-out infinite alternate;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ul,
  ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  button,
  input,
  textarea {
    font-family: inherit;
  }
`;

export default function GlobalStyle() {
  return <Global styles={styles} />;
}
