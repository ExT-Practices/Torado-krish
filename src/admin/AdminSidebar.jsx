import { LayoutDashboard, Building2, Users, FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const AdminSidebar = () => {
    const location = useLocation();

    return (
        <div className="min-h-screen w-64 bg-[#1f2d44] p-6 text-white">

            {/* Logo */}
            <h1 className="mb-10 text-3xl font-bold">
                Torado Admin
            </h1>

            {/* Menu */}
            <div className="space-y-3">

                <Link
                    to="/admin"
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition ${location.pathname === "/admin"
                        ? "bg-[#5ca98a]"
                        : "hover:bg-[#2d3d56]"
                        }`}
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </Link>

                <Link
                    to="/admin/properties"
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition ${location.pathname === "/admin/properties"
                        ? "bg-[#5ca98a]"
                        : "hover:bg-[#2d3d56]"
                        }`}
                >
                    <Building2 size={20} />
                    Properties
                </Link>

                <Link
                    to="/admin/agents"
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition ${location.pathname === "/admin/agents"
                        ? "bg-[#5ca98a]"
                        : "hover:bg-[#2d3d56]"
                        }`}
                >
                    <Users size={20} />
                    Agents
                </Link>

                <Link
                    to="/admin/blogs"
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition ${location.pathname === "/admin/blogs"
                            ? "bg-[#5ca98a]"
                            : "hover:bg-[#2d3d56]"
                        }`}
                >
                    <FileText size={20} />
                    Blogs
                </Link>

            </div>

        </div>
    );
};

export default AdminSidebar;