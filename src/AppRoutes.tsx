import { memo } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import {
  AboutPage,
  HomePage,
  NotFound,
  ProjectDetailPage,
  ProjectsPage,
  SkillsPage,
} from "./components";
import MainLayout from "./MainLayout";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/detail/:name" element={<ProjectDetailPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default memo(AppRoutes);
