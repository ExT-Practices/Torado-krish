import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
    MapPin,
    BedDouble,
    Bath,
    Ruler,
    Star,
    FileText,
    UserRound,
    BadgeDollarSign,
    Home,
    Phone,
    Mail,
    Share2,
    ChevronLeft,
    ChevronRight,
    Quote,
    Send,
} from "lucide-react";

// =====================================================
// PROPERTY IMAGES
// =====================================================

import house1 from "./images/listing-image-1.jpg";
import house2 from "./images/listing-image-2.jpg";
import house3 from "./images/listing-image-3.jpg";
import house4 from "./images/listing-image-4.jpg";
import house5 from "./images/listing-image-5.jpg";
import house6 from "./images/listing-image-6.jpg";

// Image for "See How Torado Can Help You"
import howItWorksImage from "./images/about-image-1.jpg";

import livingImage from "./images/living-image-1.jpg";

import agent1 from "./images/agents-image-1.jpg";
import agent2 from "./images/agents-image-2.jpg";
import agent3 from "./images/agents-image-3.jpg";

import faqBuildingMain from "./images/faq-image-1.jpg";
import faqBuildingSmall from "./images/faq-image-2.jpg";

import footerBg from "./images/footer-bg-1.jpg";

import logo from "./images/logo.svg";

// =====================================================
// PROPERTY DATA
// =====================================================

const defaultProperties = [
    {
        image: house1,
        status: "For Rent",
        title: "New Villa In Luis Park",
        price: "$312,00",
        location: "824 Gateway Avenue, California",
        agent: "Nila Mathos",
        type: "Residential",
    },

    {
        image: house2,
        status: "For Sale",
        title: "Luxury & Modern Villa",
        price: "$135,00",
        location: "2983 Edwards Street, North Carolina",
        agent: "Nila Mathos",
        type: "Commercial",
    },

    {
        image: house3,
        status: "For Rent",
        title: "Sky villa Apartment",
        price: "$110,00",
        location: "64, 1st Avenue, High Steet, USA",
        agent: "Nila Mathos",
        type: "Apartments",
    },

    {
        image: house4,
        status: "For Rent",
        title: "Lake View Apartment",
        price: "$421,00",
        location: "124, 1st Avenue, High Steet, USA",
        agent: "Mike Hussy",
        type: "Apartments",
    },

    {
        image: house5,
        status: "For Sale",
        title: "Gorgeous Apartment",
        price: "$310,00",
        location: "2983 Edwards Street, North Carolina",
        agent: "Jonatan Doe",
        type: "Residential",
    },

    {
        image: house6,
        status: "For Rent",
        title: "Sky Pool Villa House",
        price: "$210,00",
        location: "64, 1st Avenue, High Steet, USA",
        agent: "Tomas Taylor",
        type: "Residential",
    },
];

const cities = [
    {
        name: "Florida",
        properties: "654 Properties",
        image: house1,
    },
    {
        name: "New York",
        properties: "874 Properties",
        image: house2,
    },
    {
        name: "France",
        properties: "213 Properties",
        image: house3,
    },
    {
        name: "Austin",
        properties: "234 Properties",
        image: house4,
    },
    {
        name: "Chicago",
        properties: "154 Properties",
        image: house5,
    },
    {
        name: "Huston",
        properties: "432 Properties",
        image: house6,
    },
];

const defaultAgents = [
    {
        image: agent1,
        listing: "2 Listing",
        name: "Everett Conely",
        phone: "+01 2345 67890 123",
        email: "hello@torado.com",
    },
    {
        image: agent2,
        listing: "3 Listing",
        name: "Dhon Capabel",
        phone: "+01 2345 67890 123",
        email: "hello@torado.com",
    },
    {
        image: agent3,
        listing: "6 Listing",
        name: "Michel Pulin",
        phone: "+01 2345 67890 123",
        email: "hello@torado.com",
    },
];

const newAddedProperties = [
    {
        image: house1,
        status: "For Rent",
        statusColor: "bg-[#ff6258]",
        title: "New Blue Reef Properties Sale",
        location: "824 Gateway Avenue, California",
        beds: "3 Bed",
        baths: "3 bath",
        sqft: "850 Sqft",
        agent: "Londyn Vargas",
        price: "$352,00",
        agentInitial: "L",
    },
    {
        image: house2,
        status: "For Rent",
        statusColor: "bg-[#ff6258]",
        title: "Modern Appartment With Pool",
        location: "824 Gateway Avenue, California",
        beds: "3 Bed",
        baths: "3 bath",
        sqft: "850 Sqft",
        agent: "Ravid Warner",
        price: "$112,00",
        agentInitial: "R",
    },
    {
        image: house3,
        status: "For Sale",
        statusColor: "bg-[#62ad8a]",
        title: "New Luxury & Modern Villa UK",
        location: "824 Gateway Avenue, California",
        beds: "3 Bed",
        baths: "3 bath",
        sqft: "850 Sqft",
        agent: "William Michel",
        price: "$635,00",
        agentInitial: "W",
    },
    {
        image: house4,
        status: "For Rent",
        statusColor: "bg-[#ff6258]",
        title: "Luxury Apartment For Rent",
        location: "124 Gateway Avenue, California",
        beds: "4 Bed",
        baths: "3 bath",
        sqft: "950 Sqft",
        agent: "Mike Hussy",
        price: "$421,00",
        agentInitial: "M",
    },
];

// =====================================================
// PROPERTY CARD
// =====================================================

function PropertyCard({ property }) {
    return (
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_35px_rgba(15,31,66,0.08)]">

            {/* Property Image */}
            <div className="relative h-[290px] overflow-hidden">

                <img
                    src={property.image || house1}
                    alt={property.title}
                    className="h-full w-full object-cover"
                />

                {/* Status */}
                <span
                    className={`absolute bottom-5 left-9 rounded-md px-5 py-2 text-[16px] font-semibold text-white ${property.status === "For Sale"
                        ? "bg-[#62ad8a]"
                        : "bg-[#ff6258]"
                        }`}
                >
                    {property.status}
                </span>

            </div>


            {/* Card Content */}
            <div className="px-9 pb-8 pt-8">

                {/* Title + Price */}
                <div className="flex items-center justify-between gap-4">

                    <h3 className="text-[25px] font-bold text-[#102044]">
                        {property.title}
                    </h3>

                    <span className="whitespace-nowrap text-[25px] font-bold text-[#ff6258]">
                        {property.price}
                    </span>

                </div>


                {/* Location */}
                <div className="mt-5 flex items-center gap-3 text-[18px] text-[#52617c]">

                    <MapPin
                        size={21}
                        strokeWidth={2}
                        className="text-[#4ca87c]"
                    />

                    <span>{property.location}</span>

                </div>


                {/* Property Details */}
                <div className="mt-6 flex items-center gap-7 text-[17px] text-[#52617c]">

                    <div className="flex items-center gap-2">

                        <BedDouble
                            size={22}
                            className="text-[#4ca87c]"
                        />

                        <span>{property.bedrooms} Bed</span>

                    </div>


                    <div className="flex items-center gap-2">

                        <Bath
                            size={22}
                            className="text-[#4ca87c]"
                        />

                        <span>{property.bathrooms} Bath</span>

                    </div>


                    <div className="flex items-center gap-2">

                        <Ruler
                            size={22}
                            className="text-[#4ca87c]"
                        />

                        <span>850 Sqft</span>

                    </div>

                </div>


                {/* Divider */}
                <div className="my-6 border-t border-gray-200"></div>


                {/* Agent + Rating */}
                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-4">

                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e9f3ee]">

                            <UserRound
                                size={22}
                                className="text-[#62ad8a]"
                            />

                        </div>

                        <span className="text-[18px] text-[#52617c]">
                            By {property.agent}
                        </span>

                    </div>


                    <div className="flex gap-1">

                        {[1, 2, 3, 4, 5].map((star) => (

                            <Star
                                key={star}
                                size={17}
                                fill="#ffb800"
                                strokeWidth={0}
                                className="text-[#ffb800]"
                            />

                        ))}

                    </div>

                </div>

                <div className="mt-6">
                    <Link
                        to="/property-details"
                        state={{ property }}
                        className="inline-block rounded-md bg-[#ff6258] px-6 py-3 font-semibold text-white transition hover:bg-[#f45147]"
                    >
                        View Details
                    </Link>
                </div>

            </div>

        </div>
    );
}

// =====================================================
// HOW TORADO CAN HELP - STEP CARD
// =====================================================

function HelpCard({ icon: Icon, number, title }) {
    return (
        <div className="relative min-h-[330px] overflow-hidden rounded-2xl bg-white p-9 shadow-[0_10px_35px_rgba(15,31,66,0.07)]">

            {/* Icon */}
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#fff0ee]">

                <Icon
                    size={43}
                    strokeWidth={1.6}
                    className="text-[#ff6258]"
                />

            </div>


            {/* Large Number */}
            <span className="absolute right-7 top-4 select-none text-[80px] font-light leading-none text-[#edf0f2]">
                {number}
            </span>


            {/* Title */}
            <h3 className="relative mt-8 text-[26px] font-bold text-[#102044]">
                {title}
            </h3>


            {/* Description */}
            <p className="mt-4 text-[16px] leading-7 text-[#52617c]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
                sed do eiusmod tempor incididunt ut labore et dolore
                magna aliqua.
            </p>

        </div>
    );
}

// =====================================================
// AGENT CARD
// =====================================================

function AgentCard({ agent }) {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-[0_10px_35px_rgba(15,31,66,0.08)]">

            {/* Agent Image */}
            <div className="relative h-[350px] overflow-hidden">

                <img
                    src={agent.image}
                    alt={agent.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />

                {/* Listing Badge */}
                <span className="absolute left-6 top-6 rounded-md bg-[#62ad8a] px-5 py-2 text-[15px] font-semibold text-white">
                    {agent.listing}
                </span>

            </div>


            {/* Share Button */}
            <button
                className="absolute right-6 top-[320px] flex h-[58px] w-[58px] items-center justify-center rounded-md bg-[#ff6258] text-white shadow-lg transition hover:bg-[#f45147]"
                aria-label="Share"
            >
                <Share2 size={22} strokeWidth={2} />
            </button>


            {/* Agent Information */}
            <div className="px-8 pb-7 pt-7">

                <h3 className="text-[25px] font-bold text-[#102044]">
                    {agent.name}
                </h3>


                {/* Phone */}
                <div className="mt-4 flex items-center gap-3">

                    <Phone
                        size={18}
                        className="text-[#62ad8a]"
                    />

                    <span className="text-[16px] text-[#52617c]">
                        {agent.phone}
                    </span>

                </div>


                {/* Email */}
                <div className="mt-3 flex items-center gap-3">

                    <Mail
                        size={18}
                        className="text-[#62ad8a]"
                    />

                    <span className="text-[16px] text-[#52617c]">
                        {agent.email}
                    </span>

                </div>


                {/* View Profile */}
                <Link
                    to="/agent-details"
                    state={{ agent }}
                    className="mt-5 inline-block font-semibold text-[#102044] transition hover:text-[#ff6258]"
                >
                    View Profile
                </Link>

            </div>

        </div>
    );
}

// =====================================================
// MAIN LISTINGS SECTION
// =====================================================

function ListingsSection() {
    // Cities carousel state — clicking the arrows rotates the
    // visible cities left/right instead of navigating pages.
    const [properties, setProperties] = useState([]);
    const [agents, setAgents] = useState(defaultAgents);
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/properties"
                );

                const data = await response.json();

                setProperties(data);
            } catch (error) {
                console.error("Error fetching properties:", error);
            }
        };

        fetchProperties();
    }, []);

    useEffect(() => {
        const fetchAgents = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/agents"
                );

                const data = await response.json();

                setAgents((prev) => [...prev, ...data]);
            } catch (error) {
                console.error("Error fetching agents:", error);
            }
        };

        fetchAgents();
    }, []);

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

    const allProperties = [...defaultProperties, ...properties];

    const [activePropertyTab, setActivePropertyTab] = useState("Residential");

    const filteredProperties = allProperties.filter((property) => {
        if (activePropertyTab === "Apartments") {
            return (
                property.type === "Apartments" ||
                property.type === "Apartment"
            );
        }

        return property.type === activePropertyTab;
    });

    const [cityList, setCityList] = useState(cities);

    const [newPropertyStart, setNewPropertyStart] = useState(0);
    const [isSliding, setIsSliding] = useState(false);

    const [openFaq, setOpenFaq] = useState(0);

    // Agents carousel — shows 3 agents at a time and steps forward
    // automatically, with dots marking the current position.
    const agentCount = agents.length;
    const agentLoopCount = agentCount * 2;
    const agentTrack =
        agentCount > 0
            ? Array.from(
                { length: agentCount * 3 },
                (_, i) => agents[i % agentCount]
            )
            : [];

    const [agentStep, setAgentStep] = useState(0);
    const [agentNoTransition, setAgentNoTransition] = useState(false);

    useEffect(() => {
        if (agentCount === 0) return;

        const agentAutoSlide = setInterval(() => {
            setAgentStep((prev) => prev + 1);
        }, 2500);

        return () => clearInterval(agentAutoSlide);
    }, [agentCount]);

    useEffect(() => {
        if (agentLoopCount === 0 || agentStep < agentLoopCount) return;

        const resetTimeout = setTimeout(() => {
            setAgentNoTransition(true);
            setAgentStep((prev) => prev - agentLoopCount);
        }, 700);

        return () => clearTimeout(resetTimeout);
    }, [agentStep, agentLoopCount]);

    useEffect(() => {
        if (!agentNoTransition) return;

        const frame = requestAnimationFrame(() => setAgentNoTransition(false));

        return () => cancelAnimationFrame(frame);
    }, [agentNoTransition]);

    useEffect(() => {
        const autoSlide = setInterval(() => {
            setNewPropertyStart((prev) =>
                (prev + 1) % newAddedProperties.length
            );
        }, 4000);

        return () => clearInterval(autoSlide);
    }, []);

    const handleNextProperty = () => {
        if (isSliding) return;

        setIsSliding(true);

        setTimeout(() => {
            setNewPropertyStart((prev) =>
                (prev + 1) % newAddedProperties.length
            );

            setIsSliding(false);
        }, 300);
    };


    const handlePrevProperty = () => {
        if (isSliding) return;

        setIsSliding(true);

        setTimeout(() => {
            setNewPropertyStart((prev) =>
                prev === 0
                    ? newAddedProperties.length - 1
                    : prev - 1
            );

            setIsSliding(false);
        }, 300);
    };

    const visibleNewProperties = [
        newAddedProperties[newPropertyStart % newAddedProperties.length],
        newAddedProperties[(newPropertyStart + 1) % newAddedProperties.length],
        newAddedProperties[(newPropertyStart + 2) % newAddedProperties.length],
    ];

    const handleNextCity = () => {
        setCityList((prev) => {
            const [first, ...rest] = prev;
            return [...rest, first];
        });
    };

    const handlePrevCity = () => {
        setCityList((prev) => {
            const last = prev[prev.length - 1];
            return [last, ...prev.slice(0, -1)];
        });
    };

    useEffect(() => {
        const slider = setInterval(() => {
            setNewPropertyStart((prev) =>
                (prev + 1) % newAddedProperties.length
            );
        }, 4000);

        return () => clearInterval(slider);
    }, []);

    const faqData = [
        {
            question: "What Is The Price Range For Your Properties?",
            answer:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat ut wisi enim veniam lorem dolore magna aliqua dolore sit amet.",
        },
        {
            question: "How Long Will It Take To Process My Application?",
            answer:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our application process is simple and designed to provide you with a quick response.",
        },
        {
            question: "What If I Need To Move Out Before My Lease Experience?",
            answer:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Please contact our support team for information about lease and moving options.",
        },
        {
            question: "What Our IT Consultants Suggest On New Topics?",
            answer:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our professional consultants are always available to guide you.",
        },
    ];

    return (
        <>

            {/* =================================================
        DISCOVER HOUSE LISTINGS
    ================================================== */}

            <section className="w-full bg-white py-24">

                <div className="mx-auto max-w-[1600px] px-10">

                    {/* Heading + Tabs */}
                    <div className="mb-12 flex items-center justify-between">

                        <h2 className="text-[50px] font-bold leading-tight text-[#102044]">
                            Discover House Listings
                        </h2>


                        <div className="flex items-center gap-6">

                            <button
                                onClick={() => setActivePropertyTab("Residential")}
                                className={`rounded-md px-8 py-5 text-[18px] font-semibold ${activePropertyTab === "Residential"
                                        ? "bg-[#62ad8a] text-white"
                                        : "bg-white text-[#102044] shadow-[0_8px_30px_rgba(15,31,66,0.08)]"
                                    }`}
                            >
                                Residential
                            </button>

                            <button
                                onClick={() => setActivePropertyTab("Commercial")}
                                className={`rounded-md px-8 py-5 text-[18px] font-semibold ${activePropertyTab === "Commercial"
                                        ? "bg-[#62ad8a] text-white"
                                        : "bg-white text-[#102044] shadow-[0_8px_30px_rgba(15,31,66,0.08)]"
                                    }`}
                            >
                                Commercial
                            </button>

                            <button
                                onClick={() => setActivePropertyTab("Apartments")}
                                className={`rounded-md px-8 py-5 text-[18px] font-semibold ${activePropertyTab === "Apartments"
                                        ? "bg-[#62ad8a] text-white"
                                        : "bg-white text-[#102044] shadow-[0_8px_30px_rgba(15,31,66,0.08)]"
                                    }`}
                            >
                                Apartments
                            </button>

                        </div>

                    </div>


                    {/* Property Grid */}
                    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">

                        {filteredProperties.map((property, index) => (
                            <PropertyCard
                                key={property._id || index}
                                property={property}
                            />
                        ))}

                    </div>


                    {/* View All Button */}
                    <div className="mt-12 flex justify-center">

                        <button className="rounded-md bg-[#ff6258] px-10 py-5 text-[18px] font-semibold text-white transition hover:bg-[#f45147]">
                            View All Listing
                        </button>

                    </div>

                </div>

            </section>


            {/* =================================================
        SEE HOW TORADO CAN HELP YOU
    ================================================== */}

            <section className="w-full bg-[#f8f8f8] py-24">
                <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.7fr] lg:gap-16">

                        <div>
                            <h2 className="max-w-[600px] text-[42px] font-bold leading-[1.15] text-[#102044] md:text-[52px]">
                                See How Torado
                                <br />
                                Can Help You
                            </h2>

                            <p className="mt-6 max-w-[600px] text-[17px] leading-8 text-[#52617c]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                                sed do eiusmod tempor incididunt ut labore et dolore
                                magna aliqua adipiscing elit.
                            </p>

                            {/* Decorative Green Line */}
                            <div className="my-8 h-[2px] w-14 bg-[#62ad8a]"></div>

                            {/* House Image */}
                            <div className="relative overflow-hidden rounded-2xl">

                                <img
                                    src={howItWorksImage}
                                    alt="House"
                                    className="h-[420px] w-full object-cover"
                                />


                                {/* Play Button */}
                                <button
                                    className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#62ad8a] text-white shadow-xl transition hover:scale-105"
                                    aria-label="Play video"
                                >

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="white"
                                        className="ml-1 h-9 w-9"
                                    >

                                        <path d="M8 5v14l11-7z" />

                                    </svg>

                                </button>

                            </div>

                        </div>

                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">

                            <HelpCard
                                number="01"
                                title="Search & Select"
                                icon={FileText}
                            />

                            <HelpCard
                                number="02"
                                title="Reserve The Property"
                                icon={UserRound}
                            />

                            <HelpCard
                                number="03"
                                title="Confirm Reservation"
                                icon={BadgeDollarSign}
                            />

                            <HelpCard
                                number="04"
                                title="Experience Agent"
                                icon={Home}
                            />

                        </div>

                    </div>
                </div>
            </section>

            {/* =================================================
            LIVING WHERE YOU LOVE MEANS LOVING YOUR LIFE
            ================================================== */}

            <section className="relative w-full overflow-hidden bg-[#f7faf8] py-24">

                {/* Background Decorations */}
                <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-br-full bg-[#eef6f1] opacity-80"></div>
                <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-tl-full bg-[#fff1ef] opacity-70"></div>

                <div className="relative z-10 mx-auto max-w-[1600px] px-6 lg:px-10">

                    <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

                        {/* ================= LEFT CONTENT ================= */}

                        <div>

                            <h2 className="max-w-[650px] text-[42px] font-bold leading-[1.15] text-[#102044] md:text-[52px]">
                                Living Where You Love
                                <br />
                                Means Loving Your Life
                            </h2>


                            <p className="mt-6 max-w-[650px] text-[17px] leading-8 text-[#52617c]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit
                                do eiusmod tempor incididunt labore et dolore magna
                                aliqua quipsum suspend ultrice risus commodo viverra
                                maecenas accumsan lacus facilisis dolore magna dolore
                                amet.
                            </p>


                            {/* ================= BENEFIT 1 ================= */}

                            <div className="mt-10 flex gap-5">

                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#fff0ee]">

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#ff6258"
                                        strokeWidth="1.7"
                                        className="h-8 w-8"
                                    >
                                        <path d="M12 2v20" />
                                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7" />
                                    </svg>

                                </div>


                                <div>

                                    <h3 className="text-[23px] font-bold text-[#102044]">
                                        Lowest Commission
                                    </h3>

                                    <p className="mt-2 max-w-[500px] text-[16px] leading-7 text-[#52617c]">
                                        Vestibulum diam sit amet quam vehicula elementum
                                        sed amet praesent sapien pellentesque dolore magna.
                                    </p>

                                </div>

                            </div>


                            {/* ================= BENEFIT 2 ================= */}

                            <div className="mt-8 flex gap-5">

                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#fff0ee]">

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#ff6258"
                                        strokeWidth="1.7"
                                        className="h-8 w-8"
                                    >
                                        <path d="M3 12h18" />
                                        <path d="M12 3v18" />
                                        <path d="M5 5l14 14" />
                                        <path d="M19 5L5 19" />
                                    </svg>

                                </div>


                                <div>

                                    <h3 className="text-[23px] font-bold text-[#102044]">
                                        Best Interest Rates
                                    </h3>

                                    <p className="mt-2 max-w-[500px] text-[16px] leading-7 text-[#52617c]">
                                        Vestibulum diam sit amet quam vehicula elementum
                                        sed amet praesent sapien pellentesque dolore magna.
                                    </p>

                                </div>

                            </div>


                            {/* ================= BENEFIT 3 ================= */}

                            <div className="mt-8 flex gap-5">

                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#fff0ee]">

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#ff6258"
                                        strokeWidth="1.7"
                                        className="h-8 w-8"
                                    >
                                        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />
                                        <path d="M9 12l2 2 4-4" />
                                    </svg>

                                </div>


                                <div>

                                    <h3 className="text-[23px] font-bold text-[#102044]">
                                        Property Insurance
                                    </h3>

                                    <p className="mt-2 max-w-[500px] text-[16px] leading-7 text-[#52617c]">
                                        Vestibulum diam sit amet quam vehicula elementum
                                        sed amet praesent sapien pellentesque dolore magna.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* ================= RIGHT IMAGE ================= */}

                        <div className="relative">

                            {/* Green Decoration */}
                            <div className="absolute -right-5 -top-5 z-0 h-32 w-32 rounded-full bg-[#e7f3ed]">
                            </div>


                            {/* Main Image */}
                            <div className="relative z-10 overflow-hidden rounded-2xl">

                                <img
                                    src={livingImage}
                                    alt="Beautiful modern home"
                                    className="h-[620px] w-full object-cover"
                                />

                            </div>


                            {/* Coral Decoration */}
                            <div className="absolute -bottom-7 -left-7 z-0 h-28 w-28 rounded-full bg-[#fff0ee]">
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =================================================
    OUR HOTTEST NEARBY CITIES
================================================== */}

            <section className="w-full bg-[#f8f9f8] py-20">

                <div className="mx-auto max-w-[1600px] px-6 lg:px-10">

                    {/* Heading + Navigation */}
                    <div className="mb-10 flex items-center justify-between">

                        <h2 className="text-[32px] font-bold text-[#102044] md:text-[38px]">
                            Our Hottest Nearby Cities
                        </h2>


                        {/* Arrow Buttons */}
                        <div className="flex items-center gap-3">

                            <button
                                onClick={handlePrevCity}
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#62ad8a] shadow-[0_5px_20px_rgba(15,31,66,0.06)] transition hover:bg-[#62ad8a] hover:text-white"
                                aria-label="Previous"
                            >
                                ←
                            </button>


                            <button
                                onClick={handleNextCity}
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#62ad8a] shadow-[0_5px_20px_rgba(15,31,66,0.06)] transition hover:bg-[#62ad8a] hover:text-white"
                                aria-label="Next"
                            >
                                →
                            </button>

                        </div>

                    </div>


                    {/* Cities */}
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">

                        {cityList.map((city) => (

                            <div
                                key={city.name}
                                className="flex flex-col items-center text-center"
                            >

                                {/* Circular Image */}
                                <div className="h-[130px] w-[130px] overflow-hidden rounded-full">

                                    <img
                                        src={city.image}
                                        alt={city.name}
                                        className="h-full w-full object-cover transition duration-300 hover:scale-110"
                                    />

                                </div>


                                {/* City Name */}
                                <h3 className="mt-4 text-[16px] font-bold text-[#102044]">
                                    {city.name}
                                </h3>


                                {/* Property Count */}
                                <p className="mt-1 text-[13px] text-[#7b879b]">
                                    {city.properties}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* =================================================
                MEET OUR AWESOME AGENTS
            ================================================== */}

            <section className="relative overflow-hidden bg-[#f8f9f8] py-24">

                {/* Section Background Decoration */}
                <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-br-full bg-[#eef6f1] opacity-70"></div>


                <div className="relative z-10">

                    {/* Heading */}
                    <div className="mx-auto max-w-[1600px] px-6 lg:px-10">

                        <div className="mb-14 text-center">

                            <p className="mb-3 text-[15px] font-semibold uppercase tracking-[3px] text-[#62ad8a]">
                                Our Team
                            </p>

                            <h2 className="text-[40px] font-bold text-[#102044] md:text-[52px]">
                                Meet Our Awesome Agents
                            </h2>

                        </div>

                    </div>


                    {/* Slider */}
                    <div className="mx-auto w-full overflow-hidden px-16">

                        <style>{`
                            @keyframes propertySlide {
                                from {
                                    transform: translate3d(0, 0, 0);
                                }

                                to {
                                    transform: translate3d(-50%, 0, 0);
                                }
                            }

                            .property-slider-track {
                                display: flex;
                                width: max-content;
                                animation: propertySlide 30s linear infinite;
                                will-change: transform;
                        `}</style>


                        <div
                            className={`flex gap-8 ${agentNoTransition
                                ? ""
                                : "transition-transform duration-700 ease-in-out"
                                }`}
                            style={{
                                transform: `translateX(calc(-${agentStep} * ((100vw - 160px) / 3 + 32px)))`,
                            }}
                        >

                            {agentTrack.map((agent, index) => (

                                <div
                                    key={`agent-${index}`}
                                    className="w-[calc((100vw-160px)/3)] shrink-0"
                                >

                                    <AgentCard agent={agent} />

                                </div>

                            ))}

                        </div>

                    </div>


                    {/* Slider Dots */}
                    <div className="mt-10 flex items-center justify-center gap-3">

                        {Array.from({ length: agentLoopCount }).map((_, index) => (

                            <button
                                key={index}
                                onClick={() => setAgentStep(index)}
                                aria-label={`Go to agent slide ${index + 1}`}
                                className={`h-[10px] rounded-full transition-all duration-300 ${agentStep % agentLoopCount === index
                                    ? "w-8 bg-[#62ad8a]"
                                    : "w-[10px] bg-[#d7ddd9]"
                                    }`}
                            />

                        ))}

                    </div>


                    {/* View All Agents Button */}
                    <div className="mt-14 flex justify-center">

                        <button className="rounded-md bg-[#ff6258] px-10 py-4 text-[17px] font-semibold text-white transition hover:bg-[#f45147]">

                            View All Agents

                        </button>

                    </div>

                </div>

            </section>

            {/* =================================================
            PARTNER / COMPANY LOGO SLIDER
            ================================================== */}

            <section className="overflow-hidden bg-white py-14">

                <style>{`
                    @keyframes logoSlide {
                        0% {
                            transform: translateX(0);
                        }
                        100% {
                            transform: translateX(-50%);
                            }
                        }

                        .logo-slider-track {
                            display: flex;
                            width: max-content;
                            animation: logoSlide 25s linear infinite;
                        }

                        .logo-slider-track:hover {
                            animation-play-state: paused;
                        }
                `}</style>


                <div className="mx-auto w-full max-w-[1600px] overflow-hidden px-20">

                    <div className="logo-slider-track items-center gap-24 px-12 lg:gap-32">

                        {/* ================= ORIGINAL LOGOS ================= */}

                        {/* Orion */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#7bb7d1] via-[#4d8c8a] to-[#3e6339] text-[25px]">
                                🏠
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Orion
                            </span>
                        </div>


                        {/* Estate */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center text-[42px]">
                                🏠
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Estate
                            </span>
                        </div>


                        {/* Zikom */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#008f83] via-[#32a899] to-[#b94187] text-[25px]">
                                🦜
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Zikom
                            </span>
                        </div>


                        {/* Demy */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#f8f1d5]">
                                <span className="text-[30px]">🏡</span>
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Demy
                            </span>
                        </div>


                        {/* Siko */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9edf8] text-[28px]">
                                🏙️
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Siko
                            </span>
                        </div>


                        {/* Raice */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center text-[38px]">
                                🏠
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Raice
                            </span>
                        </div>


                        {/* ================= DUPLICATE LOGOS ================= */}

                        {/* Orion */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#7bb7d1] via-[#4d8c8a] to-[#3e6339] text-[25px]">
                                🏠
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Orion
                            </span>
                        </div>


                        {/* Estate */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center text-[42px]">
                                🏠
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Estate
                            </span>
                        </div>


                        {/* Zikom */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#008f83] via-[#32a899] to-[#b94187] text-[25px]">
                                🦜
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Zikom
                            </span>
                        </div>


                        {/* Demy */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#f8f1d5]">
                                <span className="text-[30px]">🏡</span>
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Demy
                            </span>
                        </div>


                        {/* Siko */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9edf8] text-[28px]">
                                🏙️
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Siko
                            </span>
                        </div>


                        {/* Raice */}
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center text-[38px]">
                                🏠
                            </div>

                            <span className="text-[30px] font-medium text-[#24324a]">
                                Raice
                            </span>
                        </div>

                    </div>

                </div>

            </section>

            {/* =================================================
    WHAT OUR USERS SAY / TESTIMONIAL SECTION
================================================== */}

            <section className="relative overflow-hidden bg-[#16233d] py-24">

                {/* Background Image Overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.12]"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80')",
                    }}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-[#17243d]/80" />

                {/* Decorative Dots */}
                <div className="absolute bottom-20 left-20 grid grid-cols-10 gap-3 opacity-40">
                    {Array.from({ length: 50 }).map((_, property) => (
                        <span
                            key={property._id}
                            className="h-1.5 w-1.5 rounded-full bg-white"
                        />
                    ))}
                </div>

                <div className="absolute bottom-20 right-20 grid grid-cols-10 gap-3 opacity-40">
                    {Array.from({ length: 50 }).map((_, property) => (
                        <span
                            key={property._id}
                            className="h-1.5 w-1.5 rounded-full bg-white"
                        />
                    ))}
                </div>


                <div className="relative z-10 mx-auto max-w-[1600px] px-10">

                    {/* Heading */}
                    <h2 className="mb-12 text-center text-[42px] font-bold text-white lg:text-[50px]">
                        What Our Users Say About Us
                    </h2>


                    <div className="grid items-center gap-14 lg:grid-cols-[500px_1fr] xl:grid-cols-[520px_1fr]">

                        {/* Left Property Image */}
                        <div className="overflow-hidden rounded-[10px]">

                            {/* Replace this image later with your own image */}
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=90"
                                alt="Modern House"
                                className="h-[370px] w-full object-cover lg:h-[370px]"
                            />

                        </div>


                        {/* Right Testimonial Content */}
                        <div className="relative">

                            {/* Stars */}
                            <div className="absolute right-8 top-2 flex items-center gap-2">

                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={24}
                                        fill="#f5bd00"
                                        strokeWidth={0}
                                        className="text-[#f5bd00]"
                                    />
                                ))}

                            </div>


                            {/* Quote Icon */}
                            <div className="mb-7 pt-10">

                                <Quote
                                    size={58}
                                    fill="#ff6258"
                                    strokeWidth={0}
                                    className="text-[#ff6258]"
                                />

                            </div>


                            {/* Testimonial Text */}
                            <p className="max-w-[950px] text-[20px] leading-[1.8] text-[#f1f3f7] lg:text-[22px]">

                                "Proin gravida nibh velit auctor aliquet. Aenean sollicitudin lorem
                                quis bibendum auctor nisi elit consequat ipsum nec sagittis sem nibh
                                id elit. Duis sed odio sit amet nibh vulputate cursus lorem ipsum
                                dolor sit amet consectetur adipiscing elit sed euismod."

                            </p>


                            {/* Customer */}
                            <div className="mt-8 flex items-center gap-5">

                                {/* Customer Image */}
                                <div className="h-[82px] w-[82px] overflow-hidden rounded-full border-[3px] border-[#ff6258]">

                                    {/* Replace image later */}
                                    <img
                                        src="https://randomuser.me/api/portraits/men/32.jpg"
                                        alt="Customer"
                                        className="h-full w-full object-cover"
                                    />

                                </div>


                                {/* Name */}
                                <div>

                                    <h3 className="text-[27px] font-bold text-white">
                                        Anderson Trembly
                                    </h3>

                                    <p className="mt-1 text-[18px] text-[#d4d8e0]">
                                        Happy Customer
                                    </p>

                                </div>

                            </div>


                            {/* Slider Buttons */}
                            <div className="mt-8 flex justify-end gap-5 pr-8">

                                {/* Previous */}
                                <button
                                    onClick={handlePrevProperty}
                                    className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white text-[#5ca98a] transition duration-300 hover:bg-[#5ca98a] hover:text-white"
                                >
                                    <ChevronLeft size={30} strokeWidth={1.5} />
                                </button>


                                {/* Next */}
                                <button
                                    onClick={handleNextProperty}
                                    className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#6eaa8d] text-white transition duration-300 hover:bg-[#ff6258]"
                                >
                                    <ChevronRight size={30} strokeWidth={1.5} />
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =====================================================
    BROWSE NEW ADDED PROPERTIES SECTION
===================================================== */}

            <section className="w-full overflow-hidden bg-[#f8f9f8] py-20 lg:py-24">

                <div className="mx-auto max-w-[1600px] px-8 lg:px-10">


                    {/* Heading and Slider Buttons */}

                    <div className="mb-12 flex items-center justify-between">

                        <h2 className="text-[38px] font-bold leading-tight text-[#102044] md:text-[48px] lg:text-[52px]">
                            Browse New Added Properties
                        </h2>


                        <div className="flex items-center gap-4">

                            {/* Previous Button */}

                            <button
                                onClick={handlePrevProperty}
                                className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white text-[#62ad8a] shadow-[0_8px_25px_rgba(15,31,66,0.06)] transition hover:bg-[#62ad8a] hover:text-white"
                            >
                                <ChevronLeft size={28} strokeWidth={1.8} />
                            </button>


                            {/* Next Button */}

                            <button
                                onClick={handleNextProperty}
                                className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white text-[#62ad8a] shadow-[0_8px_25px_rgba(15,31,66,0.06)] transition hover:bg-[#62ad8a] hover:text-white"
                            >
                                <ChevronRight size={28} strokeWidth={1.8} />
                            </button>

                        </div>

                    </div>


                    {/* Property Cards */}

                    <div
                        className={`grid grid-cols-1 gap-8 transition-all duration-700 ease-in-out md:grid-cols-2 xl:grid-cols-3 ${isSliding
                            ? "translate-x-[-60px] opacity-0"
                            : "translate-x-0 opacity-100"
                            }`}
                    >


                        {visibleNewProperties.map((property, index) => (

                            <div
                                key={`${property.title}-${index}`}
                                className="overflow-hidden rounded-[14px] bg-white shadow-[0_8px_35px_rgba(15,31,66,0.07)]"
                            >


                                {/* Property Image */}

                                <div className="relative h-[305px] overflow-hidden">

                                    <img
                                        src={property.image || house1}
                                        alt={property.title}
                                        className="h-full w-full object-cover"
                                    />


                                    {/* Status Badge */}

                                    <span
                                        className={`absolute bottom-6 left-9 rounded-md px-5 py-2.5 text-[17px] font-semibold text-white ${property.statusColor}`}
                                    >
                                        {property.status}
                                    </span>

                                </div>


                                {/* Card Content */}

                                <div className="px-9 pt-8 pb-7">


                                    {/* Property Title */}

                                    <h3 className="mb-4 text-[25px] font-bold leading-tight text-[#102044]">
                                        {property.title}
                                    </h3>


                                    {/* Location */}

                                    <div className="mb-6 flex items-center gap-3 text-[18px] text-[#52617c]">

                                        <MapPin
                                            size={21}
                                            strokeWidth={1.8}
                                            className="shrink-0 text-[#62ad8a]"
                                        />

                                        <span>
                                            {property.location}
                                        </span>

                                    </div>


                                    {/* Property Details */}

                                    <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[18px] text-[#52617c]">


                                        <div className="flex items-center gap-2.5">

                                            <BedDouble
                                                size={22}
                                                strokeWidth={1.7}
                                                className="text-[#62ad8a]"
                                            />

                                            <span>{property.beds}</span>

                                        </div>


                                        <div className="flex items-center gap-2.5">

                                            <Bath
                                                size={21}
                                                strokeWidth={1.7}
                                                className="text-[#62ad8a]"
                                            />

                                            <span>{property.baths}</span>

                                        </div>


                                        <div className="flex items-center gap-2.5">

                                            <Ruler
                                                size={21}
                                                strokeWidth={1.7}
                                                className="text-[#62ad8a]"
                                            />

                                            <span>{property.sqft}</span>

                                        </div>

                                    </div>


                                    {/* Divider */}

                                    <div className="my-7 border-t border-[#e3e3e3]"></div>


                                    {/* Agent and Price */}

                                    <div className="flex items-center justify-between gap-4">


                                        {/* Agent */}

                                        <div className="flex items-center gap-3">

                                            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#f1b45c] text-[17px] font-bold text-white">

                                                {property.agentInitial}

                                            </div>


                                            <span className="text-[18px] text-[#52617c]">

                                                By {property.agent}

                                            </span>

                                        </div>


                                        {/* Price */}

                                        <span className="whitespace-nowrap text-[26px] font-semibold text-[#f15d50]">

                                            {property.price}

                                        </span>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= FAQ SECTION ================= */}

            <section className="relative overflow-hidden bg-[#f7f8fa] py-[100px]">

                <div className="mx-auto max-w-[1640px] px-6 xl:px-10">

                    <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">

                        {/* ================= LEFT SIDE IMAGES ================= */}

                        <div className="relative min-h-[610px]">

                            {/* Small Building Image */}

                            <div className="absolute bottom-0 left-0 z-10 h-[415px] w-[310px] overflow-hidden rounded-[16px] sm:w-[360px]">

                                <img
                                    src={faqBuildingSmall}
                                    alt="Building"
                                    className="h-full w-full object-cover"
                                />

                            </div>


                            {/* Decorative Line */}

                            <div className="absolute bottom-[30px] left-[-40px] h-[120px] w-[120px] border-b-2 border-l-2 border-[#ff8a80] opacity-60">
                            </div>


                            {/* Main Building Image */}

                            <div className="absolute right-0 top-0 h-[610px] w-[72%] overflow-hidden rounded-[16px]">

                                <img
                                    src={faqBuildingMain}
                                    alt="Apartment Building"
                                    className="h-full w-full object-cover"
                                />

                            </div>


                            {/* Happy Customer Floating Card */}

                            <div className="absolute left-[105px] top-[58px] z-30 flex h-[126px] w-[295px] items-center rounded-r-[18px] bg-white px-8 shadow-[0_10px_40px_rgba(15,31,66,0.08)]">

                                {/* Circle Icon */}

                                <div className="absolute -left-[40px] flex h-[78px] w-[78px] items-center justify-center rounded-full bg-[#5f9d82] text-white shadow-lg">

                                    <svg
                                        width="38"
                                        height="38"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4 21V10.5L12 4L20 10.5V21"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />

                                        <path
                                            d="M9 21V15H15V21"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />

                                        <path
                                            d="M8 11H8.01"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />

                                        <path
                                            d="M16 11H16.01"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                    </svg>

                                </div>


                                <div className="ml-8">

                                    <h3 className="text-[46px] font-bold leading-none text-[#102044]">
                                        3000+
                                    </h3>

                                    <p className="mt-3 text-[18px] text-[#596579]">
                                        Happy Customer
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* ================= RIGHT SIDE FAQ ================= */}

                        <div className="relative">

                            <h2 className="max-w-[750px] text-[42px] font-bold leading-[1.35] text-[#102044] xl:text-[52px]">

                                Need To Ask Some Questions
                                <br />
                                Or Check Questions

                            </h2>


                            {/* FAQ List */}

                            <div className="mt-10 space-y-5">

                                {faqData.map((faq, index) => {

                                    const isOpen = openFaq === index;

                                    return (

                                        <div
                                            key={index}
                                            className="overflow-hidden"
                                        >

                                            {/* Question Button */}

                                            <button
                                                onClick={() =>
                                                    setOpenFaq(isOpen ? -1 : index)
                                                }
                                                className="flex w-full items-center gap-7 text-left"
                                            >

                                                {/* Plus / Minus Circle */}

                                                <div
                                                    className={`flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full text-[30px] font-medium shadow-[0_8px_30px_rgba(15,31,66,0.08)] transition-all duration-300 ${isOpen
                                                        ? "bg-[#ff6258] text-white"
                                                        : "bg-white text-[#102044]"
                                                        }`}
                                                >
                                                    {isOpen ? "−" : "+"}
                                                </div>


                                                {/* Question */}

                                                <h3 className="text-[21px] font-bold leading-relaxed text-[#102044] xl:text-[24px]">

                                                    {faq.question}

                                                </h3>

                                            </button>


                                            {/* Dropdown Answer */}

                                            <div
                                                className={`grid transition-all duration-500 ease-in-out ${isOpen
                                                    ? "mt-4 grid-rows-[1fr] opacity-100"
                                                    : "mt-0 grid-rows-[0fr] opacity-0"
                                                    }`}
                                            >

                                                <div className="overflow-hidden">

                                                    <p className="ml-[87px] max-w-[750px] pb-2 text-[17px] leading-[1.8] text-[#596579] xl:text-[19px]">

                                                        {faq.answer}

                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    );

                                })}

                            </div>


                            {/* Decorative Circle */}

                            <div className="pointer-events-none absolute bottom-[-90px] right-0 h-[140px] w-[140px] rounded-full border-2 border-[#7ca991] opacity-50">
                            </div>

                            <div className="pointer-events-none absolute bottom-[-45px] right-[65px] h-[115px] w-[115px] rounded-full border-2 border-[#7ca991] opacity-40">
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Footer Section */}
            <footer
                className="relative overflow-hidden bg-[#17243b] text-white"
                style={{
                    backgroundImage: `linear-gradient(rgba(23, 36, 59, 0.92), rgba(23, 36, 59, 0.92)), url(${footerBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                {/* Main Footer */}
                <div className="mx-auto max-w-[1650px] px-8 py-20 xl:px-16">

                    <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">

                        {/* Torado Column */}
                        <div>

                            {/* Logo */}
                            <div className="mb-7 flex items-center gap-3">
                                <img
                                    src={logo}
                                    alt="Torado Logo"
                                    className="h-[55px] w-auto object-contain"
                                />
                            </div>

                            {/* Description */}
                            <p className="max-w-[390px] text-[17px] leading-[1.9] text-[#e2e5eb]">
                                Duis consec feugiat auctor morbi nec enim luctus
                                feugiat arcu id ultricies ante Duis massa eleifend
                                non feugiat.
                            </p>

                            {/* Address */}
                            <div className="mt-5 flex items-center gap-3">
                                <MapPin
                                    size={20}
                                    fill="#ff7166"
                                    className="shrink-0 text-[#ff7166]"
                                />

                                <span className="text-[17px] text-[#e2e5eb]">
                                    2983 Edwards Street, North Carolina
                                </span>
                            </div>

                            {/* Email */}
                            <div className="mt-4 flex items-center gap-3">
                                <Mail
                                    size={20}
                                    fill="#ff7166"
                                    className="shrink-0 text-[#ff7166]"
                                />

                                <span className="text-[17px] text-[#e2e5eb]">
                                    hello@torado.com
                                </span>
                            </div>

                            {/* Phone */}
                            <div className="mt-4 flex items-center gap-3">
                                <Phone
                                    size={20}
                                    fill="#ff7166"
                                    className="shrink-0 text-[#ff7166]"
                                />

                                <span className="text-[17px] text-[#e2e5eb]">
                                    (+68)1221 09876
                                </span>
                            </div>

                        </div>


                        {/* Quick Links */}
                        <div>

                            <h3 className="text-[29px] font-bold">
                                Quick Links
                            </h3>

                            {/* Underline */}
                            <div className="relative mt-3 mb-9 h-[2px] w-[165px] bg-[#607087]">
                                <div className="absolute left-0 top-0 h-[2px] w-[62px] bg-[#ff7166]"></div>
                            </div>

                            <ul className="space-y-4">

                                <li>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-[18px] text-[#e2e5eb] transition hover:text-[#ff7166]"
                                    >
                                        <ChevronRight size={20} strokeWidth={2.5} />
                                        About Us
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-[18px] text-[#e2e5eb] transition hover:text-[#ff7166]"
                                    >
                                        <ChevronRight size={20} strokeWidth={2.5} />
                                        Latest News
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-[18px] text-[#e2e5eb] transition hover:text-[#ff7166]"
                                    >
                                        <ChevronRight size={20} strokeWidth={2.5} />
                                        Contact Us
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-[18px] text-[#e2e5eb] transition hover:text-[#ff7166]"
                                    >
                                        <ChevronRight size={20} strokeWidth={2.5} />
                                        Testimonials
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-[18px] text-[#e2e5eb] transition hover:text-[#ff7166]"
                                    >
                                        <ChevronRight size={20} strokeWidth={2.5} />
                                        Meet Our Agents
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 text-[18px] text-[#e2e5eb] transition hover:text-[#ff7166]"
                                    >
                                        <ChevronRight size={20} strokeWidth={2.5} />
                                        Privacy policy
                                    </a>
                                </li>

                            </ul>

                        </div>


                        {/* Latest Blog */}
                        <div>

                            <h3 className="text-[29px] font-bold">
                                Latest Blog
                            </h3>

                            {/* Underline */}
                            <div className="relative mt-3 mb-9 h-[2px] w-[165px] bg-[#607087]">
                                <div className="absolute left-0 top-0 h-[2px] w-[62px] bg-[#ff7166]"></div>
                            </div>

                            {/* Blog 1 */}
                            <div className="flex gap-5">

                                <img
                                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                                    alt="Blog"
                                    className="h-[110px] w-[110px] rounded-lg object-cover"
                                />

                                <div>
                                    <p className="mb-3 text-[16px] text-[#e2e5eb]">
                                        02 June 2025
                                    </p>

                                    <h4 className="max-w-[260px] text-[18px] font-semibold leading-[1.6] text-white">
                                        Redfin Unveils the Best Canadian Cities for Biking
                                    </h4>
                                </div>

                            </div>


                            {/* Blog 2 */}
                            <div className="mt-7 flex gap-5">

                                <img
                                    src="https://images.unsplash.com/photo-1600585152915-d208bec867a1"
                                    alt="Blog"
                                    className="h-[110px] w-[110px] rounded-lg object-cover"
                                />

                                <div>
                                    <p className="mb-3 text-[16px] text-[#e2e5eb]">
                                        03 June 2025
                                    </p>

                                    <h4 className="max-w-[280px] text-[18px] font-semibold leading-[1.6] text-white">
                                        Apartio Helps Get Your Dream & Luxury Space Alexa
                                    </h4>
                                </div>

                            </div>

                        </div>


                        {/* Subscribe */}
                        <div>

                            <h3 className="text-[29px] font-bold">
                                Subscribe Us
                            </h3>

                            {/* Underline */}
                            <div className="relative mt-3 mb-9 h-[2px] w-[165px] bg-[#607087]">
                                <div className="absolute left-0 top-0 h-[2px] w-full bg-[#607087]"></div>
                                <div className="absolute left-0 top-0 h-[2px] w-[62px] bg-[#ff7166]"></div>
                            </div>

                            <p className="mb-7 max-w-[390px] text-[18px] leading-[1.7] text-[#e2e5eb]">
                                Subscribe our newsletter to get our latest update & news.
                            </p>

                            {/* Email Input */}
                            <div className="flex h-[68px] max-w-[390px] overflow-hidden rounded-lg bg-white">

                                <input
                                    type="email"
                                    placeholder="Enter email address"
                                    className="min-w-0 flex-1 px-5 text-[17px] text-[#536075] outline-none"
                                />

                                <button
                                    className="m-[5px] flex h-[58px] w-[60px] shrink-0 items-center justify-center rounded-lg bg-[#ff7166] text-white transition hover:bg-[#f45d53]"
                                >
                                    <Send size={27} strokeWidth={1.5} />
                                </button>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Bottom Footer */}
                <div className="border-t border-white/10">

                    <div className="mx-auto flex max-w-[1650px] flex-col items-center justify-between gap-6 px-8 py-7 md:flex-row xl:px-16">

                        {/* Left Links */}
                        <div className="flex flex-wrap items-center justify-center gap-8 text-[17px] text-white md:justify-start">

                            <a
                                href="#"
                                className="transition hover:text-[#ff7166]"
                            >
                                Terms & conditions
                            </a>

                            <a
                                href="#"
                                className="transition hover:text-[#ff7166]"
                            >
                                Privacy policy
                            </a>

                            <a
                                href="#"
                                className="transition hover:text-[#ff7166]"
                            >
                                Help center
                            </a>

                        </div>


                        {/* Copyright */}
                        <p className="text-center text-[17px] text-white md:text-right">
                            Torado all right reserved design by:
                            <span className="ml-1 text-[#ff7166]">
                                EnvyTheme
                            </span>
                        </p>

                    </div>

                </div>

            </footer>
        </>
    );
}

export default ListingsSection;