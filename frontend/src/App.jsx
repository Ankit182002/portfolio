import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProjectsAdmin from "./admin/ProjectsAdmin";
import SkillsAdmin from "./admin/SkillsAdmin";
import MessagesAdmin from "./admin/MessagesAdmin";
import EducationAdmin from "./admin/EducationAdmin";
import SettingsAdmin from "./admin/SettingsAdmin";
import ProtectedRoute from "./routes/ProtectedRoute";
import ContactAdmin from "./admin/ContactAdmin";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<Login />} />


        <Route element={<ProtectedRoute />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/projects" element={<ProjectsAdmin />} />
          <Route path="/admin/skills" element={<SkillsAdmin />} />
          <Route path="/admin/messages" element={<MessagesAdmin />} />
          <Route path="/admin/education" element={<EducationAdmin />} />
          <Route path="/admin/settings" element={<SettingsAdmin />} />
         < Route path="/admin/contact" element={<ContactAdmin/>} />
        </Route>
      
    </Routes>
    </BrowserRouter>
  );
}

export default App;