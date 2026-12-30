import { memo } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import { About, Detail, Home, Projects, Skills } from "./routes";
import { PageNotFound, ScrollToTop } from "./components";
import MainLayout from "./MainLayout";

function Screens() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/detail/:name" element={<Detail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/about" element={<About />} />
        </Route>

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
}

export default memo(Screens);
