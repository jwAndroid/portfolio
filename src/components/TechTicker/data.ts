import {
  react,
  typescript,
  nextjs,
  walletconnect,
  stripe,
  nodejs,
} from "../../assets/svgs";

export type TickerItem = {
  name: string;
  category: string;
  icon: string;
  invertOnLight?: boolean;
};

export const defaultItems: TickerItem[] = [
  { name: "React Native", category: "Mobile", icon: react },
  { name: "TypeScript", category: "Language", icon: typescript },
  { name: "Next.js", category: "Framework", icon: nextjs, invertOnLight: true },
  {
    name: "Web3 / WalletConnect",
    category: "Blockchain",
    icon: walletconnect,
  },
  { name: "PG Payment", category: "Fintech", icon: stripe },
  { name: "Node.js", category: "Runtime", icon: nodejs },
];
