import AdminSidebar from "./AdminSidebar";
import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";

const AdminAgents = () => {
    const [showForm, setShowForm] = useState(false);
    const [agents, setAgents] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        image: "",
        description: "",
    });

    useEffect(() => {
        const fetchAgents = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/agents"
                );

                const data = await response.json();

                setAgents(data);
            } catch (error) {
                console.error("Error fetching agents:", error);
            }
        };

        fetchAgents();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleEdit = (agent) => {
        setEditingId(agent._id);

        setFormData({
            name: agent.name,
            email: agent.email,
            phone: agent.phone,
            image: agent.image || "",
            description: agent.description || "",
        });

        setShowForm(true);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this agent?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/agents/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete agent");
            }

            setAgents((prev) =>
                prev.filter((agent) => agent._id !== id)
            );

            alert("Agent deleted successfully!");
        } catch (error) {
            console.error("Error deleting agent:", error);
            alert(error.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = editingId
                ? `http://localhost:5000/api/agents/${editingId}`
                : "http://localhost:5000/api/agents";

            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save agent");
            }

            if (editingId) {
                setAgents((prev) =>
                    prev.map((agent) =>
                        agent._id === editingId ? data : agent
                    )
                );

                alert("Agent updated successfully!");
            } else {
                setAgents((prev) => [...prev, data]);

                alert("Agent added successfully!");
            }

            setFormData({
                name: "",
                email: "",
                phone: "",
                image: "",
                description: "",
            });

            setEditingId(null);
            setShowForm(false);
        } catch (error) {
            console.error("Error saving agent:", error);
            alert(error.message);
        }
    };

    return (
        <div className="flex min-h-screen">
            <AdminSidebar />

            <div className="flex-1 bg-[#f5f6f8] p-10">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-[#1f2d44]">
                            Agents
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Manage Torado agents
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditingId(null);

                            setFormData({
                                name: "",
                                email: "",
                                phone: "",
                                image: "",
                                description: "",
                            });

                            setShowForm(true);
                        }}
                        className="flex items-center gap-2 rounded-lg bg-[#5ca98a] px-5 py-3 font-medium text-white transition hover:bg-[#4d9679]"
                    >
                        <Plus size={20} />
                        Add Agent
                    </button>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {agents.map((agent) => (
                        <div
                            key={agent._id}
                            className="rounded-xl bg-white p-6 shadow-sm"
                        >
                            <div className="mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gray-100">
                                {agent.image ? (
                                    <img
                                        src={agent.image}
                                        alt={agent.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="text-2xl font-bold text-gray-400">
                                        {agent.name?.charAt(0)}
                                    </span>
                                )}
                            </div>

                            <h2 className="text-xl font-bold text-[#1f2d44]">
                                {agent.name}
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                {agent.email}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                                {agent.phone}
                            </p>

                            <p className="mt-4 text-sm text-gray-600">
                                {agent.description}
                            </p>

                            <div className="mt-5 flex gap-3">
                                <button
                                    onClick={() => handleEdit(agent)}
                                    className="flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                                >
                                    <Pencil size={16} />
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        handleDelete(agent._id)
                                    }
                                    className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                                >
                                    <Trash2 size={16} />
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-[#1f2d44]">
                                    {editingId
                                        ? "Edit Agent"
                                        : "Add New Agent"}
                                </h2>

                                <button
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingId(null);
                                    }}
                                    className="text-gray-500 transition hover:text-gray-800"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >
                                <div>
                                    <label className="mb-2 block font-medium text-gray-700">
                                        Agent Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter agent name"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-medium text-gray-700">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter email"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-medium text-gray-700">
                                        Phone
                                    </label>

                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter phone number"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-medium text-gray-700">
                                        Image URL
                                    </label>

                                    <input
                                        type="text"
                                        name="image"
                                        value={formData.image}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter image URL"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-medium text-gray-700">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                        rows="4"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter agent description"
                                    />
                                </div>

                                <div className="flex justify-end gap-3 pt-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowForm(false);
                                            setEditingId(null);
                                        }}
                                        className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="rounded-lg bg-[#5ca98a] px-5 py-3 font-medium text-white transition hover:bg-[#4d9679]"
                                    >
                                        {editingId
                                            ? "Update Agent"
                                            : "Add Agent"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminAgents;