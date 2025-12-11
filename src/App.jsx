import { Routes, Route, Navigate } from "react-router-dom";

import RootLayout from "./components/layout";

// Pages
import LoginPage from "./pages/login";
import Dashboard from "./pages/dashboard";

// About Pages
import AboutList from "./pages/about/index";
import CreateAbout from "./pages/about/create";
import EditAbout from "./pages/about/edit";

// Skills Pages
import SkillsIndex from "./pages/skills/index";
import CreateSkill from "./pages/skills/create";
import EditSkill from "./pages/skills/edit";

// Projects Pages
import ProjectsIndex from "./pages/projects/index";
import CreateProject from "./pages/projects/create";
import EditProject from "./pages/projects/edit";

// Blogs
import Blogs from "./pages/blogs";
import CreateBlog from "./pages/blogs/create";
import EditBlog from "./pages/blogs/edit";

// Testimonials
import Testimonials from "./pages/testimonials";
import CreateTestimonial from "./pages/testimonials/create";
import EditTestimonial from "./pages/testimonials/edit";

// Experience
import Experience from "./pages/experience";
import CreateExperience from "./pages/experience/create";
import EditExperience from "./pages/experience/edit";

// Services
import Services from "./pages/services";
import CreateService from "./pages/services/create";
import EditService from "./pages/services/edit";

//contact
import  ContactCreate from "./pages/contact/create";
import ContactEdit  from "./pages/contact/edit";
import  ContactList from "./pages/contact";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>

      {/* PUBLIC ROUTE */}
      <Route path="/login" element={<LoginPage />} />

      {/* PROTECTED ROUTES WITH LAYOUT */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <RootLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route index element={<Dashboard />} />

        {/* ABOUT CRUD */}
        <Route path="about" element={<AboutList />} />
        <Route path="about/create" element={<CreateAbout />} />
        <Route path="about/edit/:id" element={<EditAbout />} />

        {/* SKILLS CRUD */}
        <Route path="skills" element={<SkillsIndex />} />
        <Route path="skills/create" element={<CreateSkill />} />
        <Route path="skills/edit/:id" element={<EditSkill />} />

        {/* PROJECTS CRUD */}
        <Route path="projects" element={<ProjectsIndex />} />
        <Route path="projects/create" element={<CreateProject />} />
        <Route path="projects/edit/:id" element={<EditProject />} />

        {/* BLOGS CRUD */}
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/create" element={<CreateBlog />} />
        <Route path="blogs/edit/:id" element={<EditBlog />} />

        {/* TESTIMONIALS CRUD */}
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="testimonials/create" element={<CreateTestimonial />} />
        <Route path="testimonials/edit/:id" element={<EditTestimonial />} />

        {/* EXPERIENCE CRUD */}
        <Route path="experience" element={<Experience />} />
        <Route path="experience/create" element={<CreateExperience />} />
        <Route path="experience/edit/:id" element={<EditExperience />} />

        {/* SERVICES CRUD */}
        <Route path="services" element={<Services />} />
        <Route path="services/create" element={<CreateService />} />
        <Route path="services/edit/:id" element={<EditService />} />
      

      {/* CONTACT CRUD */}
        <Route path="contacts" element={<ContactList />} />
        <Route path="contact/create" element={<ContactCreate />} />
        <Route path="contact/edit/:id" element={<ContactEdit />} />
        </Route>
    </Routes>
  );
}
