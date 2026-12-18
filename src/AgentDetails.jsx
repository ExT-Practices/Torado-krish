import { Phone, Mail, ArrowLeft } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const AgentDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const agent = location.state?.agent;

    if (!agent) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-[#102044]">
                        Agent Not Found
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
            <div className="mx-auto max-w-5xl">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center gap-2 font-semibold text-[#102044]"
                >
                    <ArrowLeft size={20} />
                    Back
                </button>

                <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

                    <div className="h-[450px]">
                        <img
                            src={agent.image}
                            alt={agent.name}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="p-10">

                        <h1 className="text-4xl font-bold text-[#102044]">
                            {agent.name}
                        </h1>

                        <div className="mt-8 space-y-5">

                            <div className="flex items-center gap-3 text-lg text-[#52617c]">
                                <Phone
                                    size={22}
                                    className="text-[#62ad8a]"
                                />
                                {agent.phone}
                            </div>

                            <div className="flex items-center gap-3 text-lg text-[#52617c]">
                                <Mail
                                    size={22}
                                    className="text-[#62ad8a]"
                                />
                                {agent.email}
                            </div>

                        </div>

                        <div className="mt-8 border-t border-gray-200 pt-8">

                            <p className="text-sm text-gray-500">
                                Listings
                            </p>

                            <p className="mt-1 text-xl font-semibold text-[#102044]">
                                {agent.listing}
                            </p>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentDetails;