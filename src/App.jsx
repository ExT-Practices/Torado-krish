import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Homepage from "./Homepage";
import StatsSection from "./StatsSection";
import ListingsSection from "./ListingsSection";
import AdminDashboard from "./admin/AdminDashboard";
import AdminProperties from "./admin/AdminProperties";
import AdminAgents from "./admin/AdminAgents";
import AdminBlogs from "./admin/AdminBlogs";
import PropertyDetails from "./PropertyDetails";
import AgentDetails from "./AgentDetails";
import Blog from "./Blog";
import BlogDetails from "./BlogDetails";

function App() {
  return (
    <Routes>

      {/* User Home Page */}
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Homepage />
            <StatsSection />
            <ListingsSection />
          </>
        }
      />

      {/* Admin Dashboard */}
      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/properties"
        element={<AdminProperties />}
      />

      <Route path="/admin/agents" element={<AdminAgents />} />

      <Route path="/admin/blogs" element={<AdminBlogs />} />

      <Route path="/property-details" element={<PropertyDetails />} />

      <Route path="/agent-details" element={<AgentDetails />} />

      <Route
        path="/blog"
        element={
          <>
            <Navbar />
            <Blog />
          </>
        }
      />

      <Route
        path="/blog-details"
        element={
          <>
            <Navbar />
            <BlogDetails />
          </>
        }
      />


    </Routes>
  );
}

export default App;