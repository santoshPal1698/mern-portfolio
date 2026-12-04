import { lazy } from "react";
const Home = lazy(() => import("../Components/Home"));
const vihanLanding = lazy(() => import("../Components/LandingPage/Viahaantechlanding"));
const bulkEmail = lazy(()=> import("../Components/BulkMail/ResumeOutreachForm"))
const Admin = lazy(() => import("../Components/sections/Admin"));
const userDashboard = lazy(() => import("../Components/sections/User/users-dashboards"));
const userBio = lazy(() => import("../Components/sections/Admin/AdminIntro"));
const User = lazy(() => import("../Components/sections/Admin/jsonApi"));
const Login = lazy(() => import("../Components/sections/Admin/Login"));
const Weather = lazy(() => import("../Components/Weather"));
const PageNotFound = lazy(() => import("../Components/PageNotFound"));
const travelers = lazy(() => import("../Components/Tour-Travels/Vihan"));
const ipm = lazy(() => import("../Components/IPM/realty_with_sp"));
const AdminProjects = lazy(() => import("../Components/sections/Admin/AdminProjects"));
const interview = lazy(() => import("../Components/InterView-Guide/InterviewPrepLibrary"));

const AdminProjectsForm = lazy(() => import("../Components/sections/Admin/Admin_Form/ProjectForm"));
const AdminEducationForm = lazy(() => import("../Components/sections/Admin/Admin_Form/EducationForm"));
const AdminExperienceForm = lazy(() => import("../Components/sections/Admin/Admin_Form/ExperienceForm"));
const AdminAllSkillsForm = lazy(() => import("../Components/sections/Admin/Admin_Form/AllSkillsForm"));

const allRoutes = [
  { path: "/", element: vihanLanding },
  { path: "/user/:name", element: Home },
  { path: "/vihaan", element: vihanLanding},
  { path:"bulk-email",element:bulkEmail},
  { path:"/interview",element:interview},
  { path: "/weather", element: Weather },
  { path: "/crud-user", element: User },
  { path: "/dv-travels", element: travelers },
  { path: "/realty-sp", element: ipm },
  { path: "/login", element: Login },

  { path: "/admin-dashboard", element: Admin, protected: true },
  { path: "/user-dashboard", element: userDashboard, protected: true },
  { path: "/admin/projects", element: AdminProjects ,protected: true },
  { path: "/admin/user-profile", element: userBio ,protected: true },
  { path: "/admin/project-form", element: AdminProjectsForm ,protected: true },
  { path: "/admin/project-form/:id", element: AdminProjectsForm ,protected: true },
  { path: "/admin/education-form", element: AdminEducationForm ,protected: true },
  { path: "/admin/education-form/:id", element: AdminEducationForm ,protected: true },
  { path: "/admin/experience-form", element: AdminExperienceForm ,protected: true },
  { path: "/admin/experience-form/:id", element: AdminExperienceForm ,protected: true },
  { path: "/admin/all-skills-form", element: AdminAllSkillsForm ,protected: true },
  { path: "/admin/all-skills-form/:id", element: AdminAllSkillsForm ,protected: true },

  { path: "/429", element: PageNotFound },
  { path: "/not-access", element: PageNotFound },
  { path: "*", element: PageNotFound },
];

export default allRoutes;
