import { MapPin, BedDouble, Bath, Ruler, ArrowLeft } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const PropertyDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const property = location.state?.property;

    if (!property) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-[#102044]">
                        Property Not Found
                    </h1>

                    <button
                        onClick={() => navigate("/")}
                        className="mt-6 rounded-md bg-[#ff6258] px-6 py-3 font-semibold text-white"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f5f6f8] px-6 py-12">
            <div className="mx-auto max-w-6xl">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center gap-2 font-semibold text-[#102044]"
                >
                    <ArrowLeft size={20} />
                    Back
                </button>

                <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

                    <div className="relative h-[500px]">
                        <img
                            src={property.image}
                            alt={property.title}
                            className="h-full w-full object-cover"
                        />

                        <span className="absolute bottom-6 left-8 rounded-md bg-[#ff6258] px-5 py-2 font-semibold text-white">
                            {property.status}
                        </span>
                    </div>

                    <div className="p-10">

                        <div className="flex items-start justify-between gap-6">
                            <div>
                                <h1 className="text-4xl font-bold text-[#102044]">
                                    {property.title}
                                </h1>

                                <div className="mt-4 flex items-center gap-2 text-lg text-[#52617c]">
                                    <MapPin
                                        size={22}
                                        className="text-[#4ca87c]"
                                    />
                                    {property.location}
                                </div>
                            </div>

                            <div className="text-3xl font-bold text-[#ff6258]">
                                {property.price}
                            </div>
                        </div>

                        <div className="mt-10 grid grid-cols-4 gap-6 border-y border-gray-200 py-8">

                            <div className="flex items-center gap-3">
                                <BedDouble
                                    size={25}
                                    className="text-[#4ca87c]"
                                />
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Bedrooms
                                    </p>
                                    <p className="font-semibold">
                                        3 Bed
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Bath
                                    size={25}
                                    className="text-[#4ca87c]"
                                />
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Bathrooms
                                    </p>
                                    <p className="font-semibold">
                                        3 Bath
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Ruler
                                    size={25}
                                    className="text-[#4ca87c]"
                                />
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Area
                                    </p>
                                    <p className="font-semibold">
                                        850 Sqft
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Property Type
                                </p>
                                <p className="font-semibold">
                                    {property.type}
                                </p>
                            </div>

                        </div>

                        <div className="mt-8">
                            <p className="text-sm text-gray-500">
                                Listed By
                            </p>

                            <p className="mt-1 text-xl font-semibold text-[#102044]">
                                {property.agent}
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;