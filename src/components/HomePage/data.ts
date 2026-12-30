import {
  android,
  ios,
  nextjs,
  nodejs,
  react,
  reactNative,
  rust,
  stripe,
  threejs,
  typescript,
  walletconnect,
  webgl,
} from "../../assets/svgs";

export const learningItems = [
  { name: "WebGL", desc: "shader", icon: webgl },
  { name: "Three.js", desc: "인터랙션", icon: threejs },
  { name: "Rust", desc: "wasm 입문", icon: rust },
];

export const skills = [
  {
    cat: "MOBILE",
    title: "앱 출시 · 운영",
    desc: "React Native로 커머스·채팅 앱을 만들고 스토어 운영까지",
    icons: [
      { icon: reactNative, label: "RN" },
      { icon: android, label: "Android" },
      { icon: ios, label: "iOS" },
    ],
  },
  {
    cat: "FRONTEND",
    title: "SPA · SSR 웹",
    desc: "React/Next.js 기반 대시보드·어드민·서비스 화면",
    icons: [
      { icon: react, label: "React" },
      { icon: nextjs, label: "Next.js", invertOnLight: true },
      { icon: typescript, label: "TS" },
    ],
  },
  {
    cat: "BACKEND",
    title: "API · 결제 연동",
    desc: "Node/Firebase 기반 API와 PG 결제 플로우",
    icons: [
      { icon: nodejs, label: "Node" },
      { icon: stripe, label: "PG" },
      { icon: walletconnect, label: "Wallet" },
    ],
  },
];
