import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import CodingTracker from "./pages/CodingTracker";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/coding-tracker" element={<CodingTracker />} />
          <Route path="/portfolio" element={<Portfolio />}></Route>
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
