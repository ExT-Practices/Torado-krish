import AdminSidebar from "./AdminSidebar";

const AdminDashboard = () => {
    return (
        <div className="flex min-h-screen">
            
            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <div className="flex-1 bg-[#f5f6f8] p-10">
                <h1 className="text-3xl font-bold text-[#1f2d44]">
                    Admin Dashboard
                </h1>

                <p className="mt-3 text-gray-500">
                    Welcome to the Torado Admin Panel
                </p>
            </div>

        </div>
    );
};

export default AdminDashboard;