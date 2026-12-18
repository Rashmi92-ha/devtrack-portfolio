import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import CodingTracker from "./pages/CodingTracker";
import Portfolio from "./pages/Portfolio";
import Settings from "./pages/Settings";
import GitHub from "./pages/GitHub";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/coding-tracker" element={<CodingTracker />} />
          <Route path="/portfolio" element={<Portfolio />}></Route>
          <Route path="/settings" element={<Settings />} />
          <Route path="/github" element={<GitHub />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
