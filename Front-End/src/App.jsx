import { Navigate, Route, Routes } from "react-router-dom";
import "./index.css"
import Auth from "./pages/Auth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "react-hot-toast";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import AppLayout from "./ui/AppLayout";
import Owner from "./pages/Dashboard";
import Projects from "./pages/projects";
import Project from "./pages/Project";
import OwnerSidebar from "./features/owner/OwnerSidebar";
import FreelancerSidebar from "./features/freelancer/FreelancerSidebar";
import FreelancerDashboard from "./features/freelancer/FreelancerDashboard";
import FreelancerProjects from "./features/freelancer/FreelancerProjects";
import FreelancerProposals from "./features/freelancer/FreelancerProposals";



const queryClient = new QueryClient()

function App() {
  return (

    <div className="dark:bg-secondary-700 h-screen">
      <QueryClientProvider client={queryClient}>
        <Toaster />
        <Routes>
          <Route path="/auth" element={<Auth />} />

          <Route path="/complete-profile" element={<Profile />} />
          <Route path="/owner" element={<OwnerSidebar />}>
            <Route index element={<Navigate to="dashboard" />} />
            <Route path="dashboard" element={<Owner />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<Project />} />
          </Route>
          <Route path="/freelancer" element={<FreelancerSidebar />}>
            <Route index element={<Navigate to="dashboard" />} />
            <Route path="dashboard" element={<FreelancerDashboard />} />
            <Route path="projects" element={<FreelancerProjects />} />
            <Route path="proposals" element={<FreelancerProposals />} />
          </Route>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </QueryClientProvider>
    </div>
  )
}

export default App;