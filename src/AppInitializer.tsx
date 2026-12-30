import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function AppInitializer({ children }: Props) {
  return children;
}

export default AppInitializer;
