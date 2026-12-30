import { Outlet } from "react-router-dom";

import { Footer, Header } from "./components";
import { useScrollRestoration } from "./hooks";

function MainLayout() {
  useScrollRestoration();

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;
