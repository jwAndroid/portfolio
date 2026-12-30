import { memo } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import { About, Home, ProjectDetail, Projects, Skills } from "./routes";
import { NotFound } from "./components";
import MainLayout from "./MainLayout";

function Screens() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/detail/:name" element={<ProjectDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/about" element={<About />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default memo(Screens);
