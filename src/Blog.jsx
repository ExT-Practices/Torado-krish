import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    UserRound,
    MessageCircle,
    ChevronLeft,
    ChevronRight,
    MapPin,
    Mail,
    Phone,
    Send,
} from "lucide-react";

import footerBg from "./images/footer-bg-1.jpg";

import logo from "./images/logo.svg";

const Blog = () => {
    const [blogs, setBlogs] = useState([]);
    const [search, setSearch] = useState("");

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

    const filteredBlogs = blogs.filter((blog) =>
        blog.title?.toLowerCase().includes(search.toLowerCase())
    );

    const popularBlogs = blogs.slice(0, 3);

    return (
        <div className="min-h-screen bg-white">

            {/* =====================================================
                HERO
            ===================================================== */}
            <section
                className="relative flex h-[380px] items-center justify-center bg-cover bg-center"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(16,32,68,0.88), rgba(16,32,68,0.88)), url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=80')",
                }}
            >
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white md:text-5xl">
                        Latest Form Blog
                    </h1>

                    <div className="mt-6 text-lg">
                        <span className="text-white">Home</span>

                        <span className="mx-2 text-white">/</span>

                        <span className="text-[#ff6258]">
                            Blog
                        </span>
                    </div>
                </div>
            </section>


            {/* =====================================================
                MAIN BLOG AREA
            ===================================================== */}
            <section className="bg-white px-6 py-20">

                <div className="mx-auto grid max-w-[1590px] grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">


                    {/* =================================================
                        LEFT SIDE
                    ================================================= */}
                    <div className="space-y-12">

                        {filteredBlogs.length === 0 ? (

                            <div className="rounded-xl bg-[#f8f9fa] p-16 text-center">
                                <h2 className="text-2xl font-bold text-[#102044]">
                                    No Blogs Found
                                </h2>

                                <p className="mt-3 text-[#52617c]">
                                    Add a blog from the Admin Panel.
                                </p>
                            </div>

                        ) : (

                            filteredBlogs.map((blog) => (

                                <article
                                    key={blog._id}
                                    className="overflow-hidden rounded-xl bg-white shadow-[0_10px_40px_rgba(15,31,66,0.08)]"
                                >

                                    {/* BLOG IMAGE */}
                                    <div className="relative h-[520px] overflow-hidden">

                                        <img
                                            src={
                                                blog.image ||
                                                "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80"
                                            }
                                            alt={blog.title}
                                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                                        />

                                        {/* DATE */}
                                        <div className="absolute bottom-5 left-9 flex h-[75px] w-[78px] flex-col items-center justify-center rounded-md bg-[#62ad8a] text-white">

                                            <span className="text-2xl font-bold">
                                                {blog.createdAt
                                                    ? String(
                                                        new Date(
                                                            blog.createdAt
                                                        ).getDate()
                                                    ).padStart(2, "0")
                                                    : "03"}
                                            </span>

                                            <span className="text-sm font-semibold">
                                                {blog.createdAt
                                                    ? new Date(
                                                        blog.createdAt
                                                    ).toLocaleString(
                                                        "en-US",
                                                        {
                                                            month: "short",
                                                        }
                                                    )
                                                    : "June"}
                                            </span>

                                        </div>

                                    </div>


                                    {/* BLOG CONTENT */}
                                    <div className="px-10 py-10">

                                        {/* META */}
                                        <div className="flex flex-wrap items-center gap-3 text-[16px] text-[#52617c]">

                                            <div className="flex items-center gap-2">
                                                <UserRound
                                                    size={19}
                                                    className="text-[#ff6258]"
                                                />

                                                <span>
                                                    By {blog.author}
                                                </span>
                                            </div>

                                            <span>/</span>

                                            <div className="flex items-center gap-2">
                                                <MessageCircle
                                                    size={19}
                                                    className="text-[#ff6258]"
                                                />

                                                <span>
                                                    No Comment
                                                </span>
                                            </div>

                                        </div>


                                        {/* TITLE */}
                                        <h2 className="mt-6 text-2xl font-bold leading-tight text-[#102044] md:text-3xl">
                                            {blog.title}
                                        </h2>


                                        {/* DESCRIPTION */}
                                        <p className="mt-5 text-[17px] leading-8 text-[#52617c]">
                                            {blog.description}
                                        </p>


                                        {/* READ MORE */}
                                        <Link
                                            to="/blog-details"
                                            state={{ blog }}
                                            className="mt-6 inline-block text-[17px] font-semibold text-[#ff6258] transition hover:text-[#102044]"
                                        >
                                            Read More
                                        </Link>

                                    </div>

                                </article>

                            ))

                        )}


                        {/* =================================================
                            PAGINATION
                        ================================================= */}
                        {filteredBlogs.length > 0 && (

                            <div className="flex items-center gap-3 pt-1">

                                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ff6258] text-white shadow-sm">
                                    <ChevronLeft size={21} />
                                </button>

                                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f6f8] font-semibold text-[#102044]">
                                    1
                                </button>

                                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f6f8] font-semibold text-[#102044]">
                                    2
                                </button>

                                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f6f8] font-semibold text-[#102044]">
                                    3
                                </button>

                                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f6f8] font-semibold text-[#102044]">
                                    <ChevronRight size={21} />
                                </button>

                            </div>

                        )}

                    </div>


                    {/* =================================================
                        RIGHT SIDEBAR
                    ================================================= */}
                    <aside className="space-y-8">


                        {/* SEARCH */}
                        <div className="rounded-xl bg-white p-8 shadow-[0_10px_40px_rgba(15,31,66,0.08)]">

                            <div className="flex h-[60px] overflow-hidden rounded-md border border-gray-200">

                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    className="w-full px-5 text-[17px] text-[#52617c] outline-none"
                                />

                                <button className="flex w-[65px] shrink-0 items-center justify-center bg-[#ff6258] text-white">
                                    <Search size={23} />
                                </button>

                            </div>

                        </div>


                        {/* POPULAR POST */}
                        <div className="rounded-xl bg-white p-8 shadow-[0_10px_40px_rgba(15,31,66,0.08)]">

                            <h2 className="text-2xl font-bold text-[#102044]">
                                Popular Post
                            </h2>

                            <div className="mt-7 space-y-6">

                                {popularBlogs.map((blog) => (

                                    <Link
                                        key={blog._id}
                                        to="/blog-details"
                                        state={{ blog }}
                                        className="flex gap-5"
                                    >

                                        <img
                                            src={
                                                blog.image ||
                                                "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=300&q=80"
                                            }
                                            alt={blog.title}
                                            className="h-24 w-24 shrink-0 rounded-md object-cover"
                                        />

                                        <div>

                                            <p className="text-[15px] text-[#52617c]">
                                                {blog.createdAt
                                                    ? new Date(
                                                        blog.createdAt
                                                    ).toLocaleDateString(
                                                        "en-GB",
                                                        {
                                                            day: "2-digit",
                                                            month: "long",
                                                            year: "numeric",
                                                        }
                                                    )
                                                    : "03 June 2025"}
                                            </p>

                                            <h3 className="mt-2 line-clamp-2 text-[17px] font-semibold leading-7 text-[#102044]">
                                                {blog.title}
                                            </h3>

                                        </div>

                                    </Link>

                                ))}

                            </div>

                        </div>


                        {/* CATEGORIES */}
                        <div className="rounded-xl bg-white p-8 shadow-[0_10px_40px_rgba(15,31,66,0.08)]">

                            <h2 className="text-2xl font-bold text-[#102044]">
                                Categories
                            </h2>

                            <ul className="mt-6 space-y-4 text-[17px] text-[#52617c]">

                                {[
                                    "Real Estate",
                                    "Apartments",
                                    "Real Homes",
                                    "Business",
                                    "Property",
                                ].map((category) => (

                                    <li
                                        key={category}
                                        className="flex items-center gap-4"
                                    >
                                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6258]" />

                                        {category}
                                    </li>

                                ))}

                            </ul>

                        </div>


                        {/* POPULAR TAGS */}
                        <div className="rounded-xl bg-white p-8 shadow-[0_10px_40px_rgba(15,31,66,0.08)]">

                            <h2 className="text-2xl font-bold text-[#102044]">
                                Popular Tags
                            </h2>

                            <div className="mt-6 flex flex-wrap gap-3">

                                {[
                                    "Houses",
                                    "Rooms",
                                    "Garages",
                                    "Flat",
                                    "Modern",
                                    "Luxury",
                                    "Property",
                                ].map((tag) => (

                                    <button
                                        key={tag}
                                        className="rounded-md border border-gray-200 px-6 py-3 text-[15px] text-[#52617c] transition hover:border-[#ff6258] hover:text-[#ff6258]"
                                    >
                                        {tag}
                                    </button>

                                ))}

                            </div>

                        </div>

                    </aside>

                </div>

            </section>


            {/* =====================================================
                FOOTER
            ===================================================== */}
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

        </div>
    );
};

export default Blog;