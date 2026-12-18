import AdminSidebar from "./AdminSidebar";
import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";

const AdminBlogs = () => {
    const [showForm, setShowForm] = useState(false);
    const [blogs, setBlogs] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        author: "",
        image: "",
        description: "",
    });

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/blogs"
                );

                const data = await response.json();

                setBlogs(data);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            }
        };

        fetchBlogs();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleEdit = (blog) => {
        setEditingId(blog._id);

        setFormData({
            title: blog.title,
            author: blog.author,
            image: blog.image || "",
            description: blog.description || "",
        });

        setShowForm(true);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/blogs/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete blog");
            }

            setBlogs((prev) =>
                prev.filter((blog) => blog._id !== id)
            );

            alert("Blog deleted successfully!");
        } catch (error) {
            console.error("Error deleting blog:", error);
            alert(error.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = editingId
                ? `http://localhost:5000/api/blogs/${editingId}`
                : "http://localhost:5000/api/blogs";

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
                throw new Error(data.message || "Failed to save blog");
            }

            if (editingId) {
                setBlogs((prev) =>
                    prev.map((blog) =>
                        blog._id === editingId ? data : blog
                    )
                );

                alert("Blog updated successfully!");
            } else {
                setBlogs((prev) => [...prev, data]);

                alert("Blog added successfully!");
            }

            setFormData({
                title: "",
                author: "",
                image: "",
                description: "",
            });

            setEditingId(null);
            setShowForm(false);
        } catch (error) {
            console.error("Error saving blog:", error);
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
                            Blogs
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Manage Torado blogs
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditingId(null);

                            setFormData({
                                title: "",
                                author: "",
                                image: "",
                                description: "",
                            });

                            setShowForm(true);
                        }}
                        className="flex items-center gap-2 rounded-lg bg-[#5ca98a] px-5 py-3 font-medium text-white transition hover:bg-[#4d9679]"
                    >
                        <Plus size={20} />
                        Add Blog
                    </button>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {blogs.map((blog) => (
                        <div
                            key={blog._id}
                            className="overflow-hidden rounded-xl bg-white shadow-sm"
                        >
                            {blog.image && (
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="h-48 w-full object-cover"
                                />
                            )}

                            <div className="p-6">
                                <h2 className="text-xl font-bold text-[#1f2d44]">
                                    {blog.title}
                                </h2>

                                <p className="mt-2 text-sm text-gray-500">
                                    By {blog.author}
                                </p>

                                <p className="mt-4 text-sm text-gray-600">
                                    {blog.description}
                                </p>

                                <div className="mt-5 flex gap-3">
                                    <button
                                        onClick={() =>
                                            handleEdit(blog)
                                        }
                                        className="flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                                    >
                                        <Pencil size={16} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(blog._id)
                                        }
                                        className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>
                                </div>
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
                                        ? "Edit Blog"
                                        : "Add New Blog"}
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
                                        Blog Title
                                    </label>

                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter blog title"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-medium text-gray-700">
                                        Author
                                    </label>

                                    <input
                                        type="text"
                                        name="author"
                                        value={formData.author}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter author name"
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
                                        rows="5"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        placeholder="Enter blog description"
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
                                            ? "Update Blog"
                                            : "Add Blog"}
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

export default AdminBlogs;