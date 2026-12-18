import AdminSidebar from "./AdminSidebar";
import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";

const AdminProperties = () => {
    const [activeTab, setActiveTab] = useState("Residential");
    const [showForm, setShowForm] = useState(false);

    const [properties, setProperties] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        type: "Residential",
        price: "",
        location: "",
        bedrooms: "",
        bathrooms: "",
        image: "",
        description: "",
    });

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/properties"
                );

                const data = await response.json();

                setProperties(data);

                console.log("PROPERTIES:", data);
            } catch (error) {
                console.error("Error fetching properties:", error);
            }
        };

        fetchProperties();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleEdit = (property) => {
        setEditingId(property._id);

        setFormData({
            title: property.title,
            type: property.type,
            price: property.price,
            location: property.location,
            bedrooms: property.bedrooms,
            bathrooms: property.bathrooms,
            image: property.image || "",
            description: property.description || "",
        });

        setActiveTab(property.type);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        console.log("DELETE ID:", id);

        if (!id) {
            alert("Property ID is missing");
            return;
        }

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this property?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/properties/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete property");
            }

            setProperties((prev) =>
                prev.filter(
                    (property) =>
                        property._id !== id && property.id !== id
                )
            );

            alert("Property deleted successfully!");
        } catch (error) {
            console.error("Error deleting property:", error);
            alert(error.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = editingId
                ? `http://localhost:5000/api/properties/${editingId}`
                : "http://localhost:5000/api/properties";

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
                throw new Error(data.message || "Failed to save property");
            }

            if (editingId) {
                setProperties((prev) =>
                    prev.map((property) =>
                        property._id === editingId ? data : property
                    )
                );

                alert("Property updated successfully!");
            } else {
                setProperties((prev) => [...prev, data]);

                alert("Property added successfully!");
            }

            setActiveTab(data.type);

            setFormData({
                title: "",
                type: "Residential",
                price: "",
                location: "",
                bedrooms: "",
                bathrooms: "",
                image: "",
                description: "",
            });

            setEditingId(null);
            setShowForm(false);
        } catch (error) {
            console.error("Error saving property:", error);
            alert(error.message);
        }
    };

    return (
        <div className="flex min-h-screen">

            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <div className="flex-1 bg-[#f5f6f8] p-10">

                {/* Header */}
                <div className="flex items-center justify-between">

                    <div>
                        <h1 className="text-3xl font-bold text-[#1f2d44]">
                            Properties
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Manage your property listings
                        </p>
                    </div>

                    <button
                        onClick={() => setShowForm(true)}
                        className="flex items-center gap-2 rounded-lg bg-[#5ca98a] px-5 py-3 font-medium text-white transition hover:bg-[#4d9375]"
                    >
                        <Plus size={20} />
                        Add Property
                    </button>

                </div>


                {/* Property Category Tabs */}
                <div className="mt-10 flex gap-4">

                    <button
                        onClick={() => setActiveTab("Residential")}
                        className={`rounded-lg px-6 py-3 font-medium transition ${activeTab === "Residential"
                            ? "bg-[#5ca98a] text-white"
                            : "bg-white text-[#1f2d44] hover:bg-gray-100"
                            }`}
                    >
                        Residential
                    </button>

                    <button
                        onClick={() => setActiveTab("Commercial")}
                        className={`rounded-lg px-6 py-3 font-medium transition ${activeTab === "Commercial"
                            ? "bg-[#5ca98a] text-white"
                            : "bg-white text-[#1f2d44] hover:bg-gray-100"
                            }`}
                    >
                        Commercial
                    </button>

                    <button
                        onClick={() => setActiveTab("Apartment")}
                        className={`rounded-lg px-6 py-3 font-medium transition ${activeTab === "Apartment"
                            ? "bg-[#5ca98a] text-white"
                            : "bg-white text-[#1f2d44] hover:bg-gray-100"
                            }`}
                    >
                        Apartments
                    </button>

                </div>


                {/* Property Content */}
                <div className="mt-8">

                    <h2 className="mb-6 text-2xl font-semibold text-[#1f2d44]">
                        {activeTab} Properties
                    </h2>

                    {properties.filter(
                        (property) => property.type === activeTab
                    ).length === 0 ? (

                        <div className="rounded-xl bg-white p-8 shadow-sm">
                            <p className="text-gray-500">
                                No {activeTab.toLowerCase()} properties added yet.
                            </p>
                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                            {properties
                                .filter((property) => property.type === activeTab)
                                .map((property) => (

                                    <div
                                        key={property._id}
                                        className="rounded-xl bg-white p-6 shadow-sm"
                                    >
                                        <h3 className="text-xl font-semibold text-[#1f2d44]">
                                            {property.title}
                                        </h3>

                                        <p className="mt-2 text-gray-500">
                                            {property.location}
                                        </p>

                                        <p className="mt-3 font-semibold text-[#5ca98a]">
                                            ₹ {property.price}
                                        </p>

                                        <div className="mt-4 flex gap-4 text-sm text-gray-500">
                                            <span>
                                                {property.bedrooms} Beds
                                            </span>

                                            <span>
                                                {property.bathrooms} Baths
                                            </span>
                                        </div>

                                        <div className="mt-6 flex gap-3">
                                            <button
                                                onClick={() => handleEdit(property)}
                                                className="flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => {
                                                    console.log("DELETE CLICKED ID:", property._id);
                                                    handleDelete(property._id);
                                                }}
                                                className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
                                        </div>

                                    </div>

                                ))}

                        </div>

                    )}

                </div>

                {/* Add Property Modal */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">

                        <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-8">

                            {/* Form Header */}
                            <div className="flex items-center justify-between">

                                <div>
                                    <h2 className="text-2xl font-bold text-[#1f2d44]">
                                        {editingId ? "Edit Property" : "Add New Property"}
                                    </h2>

                                    <p className="mt-1 text-gray-500">
                                        Enter the property details below
                                    </p>
                                </div>

                                <button
                                    onClick={() => setShowForm(false)}
                                    className="text-gray-500 transition hover:text-red-500"
                                >
                                    <X size={26} />
                                </button>

                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="mt-8">

                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                    {/* Property Title */}
                                    <div>
                                        <label className="mb-2 block font-medium text-[#1f2d44]">
                                            Property Title
                                        </label>

                                        <input
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            placeholder="Enter property title"
                                            required
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        />
                                    </div>


                                    {/* Property Type */}
                                    <div>
                                        <label className="mb-2 block font-medium text-[#1f2d44]">
                                            Property Type
                                        </label>

                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        >
                                            <option value="Residential">
                                                Residential
                                            </option>

                                            <option value="Commercial">
                                                Commercial
                                            </option>

                                            <option value="Apartment">
                                                Apartment
                                            </option>
                                        </select>
                                    </div>


                                    {/* Price */}
                                    <div>
                                        <label className="mb-2 block font-medium text-[#1f2d44]">
                                            Price
                                        </label>

                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleChange}
                                            placeholder="Enter price"
                                            required
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        />
                                    </div>


                                    {/* Location */}
                                    <div>
                                        <label className="mb-2 block font-medium text-[#1f2d44]">
                                            Location
                                        </label>

                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="Enter location"
                                            required
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        />
                                    </div>


                                    {/* Bedrooms */}
                                    <div>
                                        <label className="mb-2 block font-medium text-[#1f2d44]">
                                            Bedrooms
                                        </label>

                                        <input
                                            type="number"
                                            name="bedrooms"
                                            value={formData.bedrooms}
                                            onChange={handleChange}
                                            placeholder="Number of bedrooms"
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        />
                                    </div>


                                    {/* Bathrooms */}
                                    <div>
                                        <label className="mb-2 block font-medium text-[#1f2d44]">
                                            Bathrooms
                                        </label>

                                        <input
                                            type="number"
                                            name="bathrooms"
                                            value={formData.bathrooms}
                                            onChange={handleChange}
                                            placeholder="Number of bathrooms"
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                        />
                                    </div>

                                </div>


                                {/* Image */}
                                <div className="mt-5">

                                    <label className="mb-2 block font-medium text-[#1f2d44]">
                                        Property Image
                                    </label>

                                    <input
                                        type="file"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3"
                                    />

                                </div>


                                {/* Description */}
                                <div className="mt-5">

                                    <label className="mb-2 block font-medium text-[#1f2d44]">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Enter property description"
                                        className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#5ca98a]"
                                    ></textarea>

                                </div>


                                {/* Buttons */}
                                <div className="mt-8 flex justify-end gap-4">

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowForm(false);
                                            setEditingId(null);
                                        }}
                                        className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-600"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="rounded-lg bg-[#5ca98a] px-6 py-3 font-medium text-white transition hover:bg-[#4d9375]"
                                    >
                                        {editingId ? "Update Property" : "Add Property"}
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

export default AdminProperties;