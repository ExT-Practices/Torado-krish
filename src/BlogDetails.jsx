import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    Search,
    UserRound,
    MessageCircle,
    MapPin,
    Mail,
    Phone,
    Tag,
    Send,
    ChevronRight,
} from "lucide-react";

import footerBg from "./images/footer-bg-1.jpg";

import logo from "./images/logo.svg";

const BlogDetails = () => {
    const location = useLocation();
    const blog = location.state?.blog;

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

    if (!blog) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-[#102044]">
                        Blog Not Found
                    </h1>

                    <Link
                        to="/blog"
                        className="mt-5 inline-block rounded-md bg-[#ff6258] px-6 py-3 font-semibold text-white"
                    >
                        Back To Blog
                    </Link>
                </div>
            </div>
        );
    }

    const popularBlogs = blogs
        .filter((item) => item._id !== blog._id)
        .slice(0, 3);

    const date = blog.createdAt
        ? new Date(blog.createdAt)
        : new Date();

    return (
        <div className="min-h-screen bg-white text-[#102044]">

            {/* MAIN CONTENT */}
            <section className="px-6 py-14">
                <div className="mx-auto grid max-w-[1590px] grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">

                    {/* LEFT SIDE */}
                    <main>

                        {/* BLOG IMAGE */}
                        <div className="relative overflow-hidden rounded-xl">
                            <img
                                src={
                                    blog.image ||
                                    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=80"
                                }
                                alt={blog.title}
                                className="h-[590px] w-full object-cover"
                            />

                            {/* DATE */}
                            <div className="absolute bottom-6 left-9 flex h-[75px] w-[78px] flex-col items-center justify-center rounded-md bg-[#62ad8a] text-white">
                                <span className="text-2xl font-bold">
                                    {String(date.getDate()).padStart(2, "0")}
                                </span>

                                <span className="text-sm font-semibold">
                                    {date.toLocaleString("en-US", {
                                        month: "long",
                                    })}
                                </span>
                            </div>
                        </div>

                        {/* META */}
                        <div className="mt-10 flex flex-wrap items-center gap-3 text-[17px] text-[#52617c]">
                            <div className="flex items-center gap-2">
                                <UserRound
                                    size={20}
                                    className="text-[#ff6258]"
                                />
                                <span>By {blog.author}</span>
                            </div>

                            <span>/</span>

                            <div className="flex items-center gap-2">
                                <MessageCircle
                                    size={20}
                                    className="text-[#ff6258]"
                                />
                                <span>No Comment</span>
                            </div>
                        </div>

                        {/* TITLE */}
                        <h1 className="mt-6 text-3xl font-bold leading-tight md:text-[34px]">
                            {blog.title}
                        </h1>

                        {/* CONTENT */}
                        <div className="mt-6 space-y-5 text-[18px] leading-8 text-[#52617c]">

                            <p>
                                {blog.description}
                            </p>

                            <p>
                                Lorem ipsum dolor sit amet, consectetur
                                adipisicing elit, sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua.
                                Ut enim ad minim veniam, quis nostrud
                                exercitation ullamco laboris nisi ut aliquip
                                commodo consequat. Duis aute irure dolor in
                                reprehenderit in voluptate velit esse cillum
                                dolore eu fugiat nulla pariatur commodo.
                            </p>

                            {/* QUOTE */}
                            <div className="my-10 flex items-center gap-8 rounded-xl bg-white px-10 py-8 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">
                                <div className="text-[90px] leading-none font-bold text-[#ff6258]">
                                    ”
                                </div>

                                <p className="text-[22px] font-semibold leading-9 text-[#102044]">
                                    “Lorem ipsum dolor sit amet, consectetur
                                    adipis sed do eiusmod dolore sit
                                    temporincididunt ut labore dolore mag magna
                                    ipsum labor quite.”
                                </p>
                            </div>

                            <p>
                                Lorem ipsum dolor sit amet, consectetur
                                adipisicing elit, sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua.
                                Ut enim ad minim veniam, quis nostrud
                                exercitation ullamco laboris nisi ut aliquip
                                commodo consequat. Duis aute irure dolor in
                                reprehenderit in voluptate velit esse cillum
                                dolore eu fugiat nulla pariatur commodo.
                            </p>

                            <p>
                                Excepteur sint occaecat cupidatat non proident,
                                sunt in culpa qui officia deserunt mollit anim
                                id est laborum. Sed ut perspiciatis unde omnis
                                iste natus error sit voluptatem accusantium
                                doloremque laudantium.
                            </p>
                        </div>

                        {/* TAGS + SHARE */}
                        <div className="mt-12 flex flex-col justify-between gap-5 rounded-xl bg-white px-8 py-5 shadow-[0_8px_35px_rgba(15,31,66,0.08)] md:flex-row md:items-center">

                            <div className="flex items-center gap-4 text-[17px] text-[#52617c]">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200">
                                    <Tag
                                        size={19}
                                        className="text-[#ff6258]"
                                    />
                                </span>

                                <span>House, Apartments, Villa</span>
                            </div>

                            <div className="flex items-center gap-3 text-[17px]">
                                <span>Share:</span>

                                <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#ff6258]">
                                    <span className="font-bold">f</span>
                                </button>

                                <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#ff6258]">
                                    <span className="font-bold">𝕏</span>
                                </button>

                                {/* <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#ff6258]">
                                    <MessageCircleMore size={17} />
                                </button> */}
                            </div>
                        </div>

                        {/* AUTHOR */}
                        <div className="mt-12 rounded-xl bg-white p-10 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">
                            <div className="flex flex-col gap-7 md:flex-row">

                                <img
                                    src="https://randomuser.me/api/portraits/men/32.jpg"
                                    alt="Author"
                                    className="h-[105px] w-[105px] rounded-full object-cover"
                                />

                                <div>
                                    <h2 className="text-2xl font-bold">
                                        Travolta Kyon
                                    </h2>

                                    <p className="mt-3 text-[17px] leading-8 text-[#52617c]">
                                        Claritas est etiam amet sinicus, qui
                                        sequitur lorem ipsum semet coui
                                        lectorum. Lorem ipsum dolor voluptatem
                                        corporis blanditiis sadipsin elitr sed
                                        diam nonumy eirmod amet sit lorem
                                        dolore magna aliqua labore dolore
                                        aliqua ipsum.
                                    </p>

                                    <div className="mt-5 flex gap-4">
                                        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#ff6258]">
                                            <span className="font-bold">f</span>
                                        </button>

                                        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#ff6258]">
                                            <span className="font-bold">𝕏</span>
                                        </button>

                                        {/* <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#ff6258]">
                                            <MessageCircleMore size={17} />
                                        </button> */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* COMMENTS */}
                        <h2 className="mt-14 text-3xl font-bold">
                            2 Comments
                        </h2>

                        {/* COMMENT 1 */}
                        <div className="mt-7 rounded-xl bg-white p-10 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">
                            <div className="flex gap-7">

                                <img
                                    src="https://randomuser.me/api/portraits/men/41.jpg"
                                    alt="Olivioc Dsuza"
                                    className="h-[95px] w-[95px] rounded-full object-cover"
                                />

                                <div className="flex-1">
                                    <div className="flex flex-col justify-between gap-3 md:flex-row">
                                        <div>
                                            <h3 className="text-xl font-bold">
                                                Olivioc Dsuza
                                            </h3>

                                            <p className="mt-1 text-[17px] text-[#52617c]">
                                                June 20, 2025 | 07:10 pm
                                            </p>
                                        </div>

                                        <button className="font-semibold text-[#ff6258]">
                                            Reply
                                        </button>
                                    </div>

                                    <p className="mt-6 text-[17px] leading-8 text-[#52617c]">
                                        Lorem ipsum dolor sit amet consectetur
                                        sadipscing elitr sed diam nonumy eirmod
                                        tempor incididunt ut labore et dolore
                                        magna aliquyam erat dolore magna ipsum.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* COMMENT 2 */}
                        <div className="mt-8 rounded-xl bg-white p-10 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">
                            <div className="flex gap-7">

                                <img
                                    src="https://randomuser.me/api/portraits/men/52.jpg"
                                    alt="Josef Harris"
                                    className="h-[95px] w-[95px] rounded-full object-cover"
                                />

                                <div className="flex-1">
                                    <div className="flex flex-col justify-between gap-3 md:flex-row">
                                        <div>
                                            <h3 className="text-xl font-bold">
                                                Josef Harris
                                            </h3>

                                            <p className="mt-1 text-[17px] text-[#52617c]">
                                                June 22, 2025 | 07:10 pm
                                            </p>
                                        </div>

                                        <button className="font-semibold text-[#ff6258]">
                                            Reply
                                        </button>
                                    </div>

                                    <p className="mt-6 text-[17px] leading-8 text-[#52617c]">
                                        Lorem ipsum dolor sit amet consectetur
                                        sadipscing elitr sed diam nonumy eirmod
                                        tempor incididunt ut labore et dolore
                                        magna aliquyam erat dolore magna ipsum.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* LEAVE A REPLY */}
                        <div className="mt-12 rounded-xl bg-white p-10 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">

                            <h2 className="text-3xl font-bold">
                                Leave a reply
                            </h2>

                            <p className="mt-3 text-[17px] text-[#52617c]">
                                Your email address will not be published.
                                Required fields are marked
                            </p>

                            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">

                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="h-[60px] rounded-md border border-gray-200 bg-[#fafafa] px-5 text-[17px] outline-none focus:border-[#ff6258]"
                                />

                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="h-[60px] rounded-md border border-gray-200 bg-[#fafafa] px-5 text-[17px] outline-none focus:border-[#ff6258]"
                                />

                            </div>

                            <textarea
                                placeholder="Comment"
                                className="mt-7 h-[180px] w-full resize-none rounded-md border border-gray-200 bg-[#fafafa] p-5 text-[17px] outline-none focus:border-[#ff6258]"
                            />

                            <button className="mt-7 rounded-md bg-[#ff6258] px-9 py-4 text-[17px] font-bold text-white transition hover:bg-[#102044]">
                                Post A Comment
                            </button>
                        </div>

                    </main>

                    {/* RIGHT SIDEBAR */}
                    <aside className="space-y-8">

                        {/* SEARCH */}
                        <div className="rounded-xl bg-white p-8 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">
                            <div className="flex h-[60px] overflow-hidden rounded-md border border-gray-200">

                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    className="w-full px-5 text-[17px] outline-none"
                                />

                                <button className="flex w-[65px] items-center justify-center bg-[#ff6258] text-white">
                                    <Search size={23} />
                                </button>

                            </div>
                        </div>

                        {/* POPULAR POST */}
                        <div className="rounded-xl bg-white p-9 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">

                            <h2 className="text-2xl font-bold">
                                Popular Post
                            </h2>

                            <div className="mt-7 space-y-6">

                                {popularBlogs.map((item) => (
                                    <Link
                                        key={item._id}
                                        to="/blog-details"
                                        state={{ blog: item }}
                                        className="flex gap-5"
                                    >
                                        <img
                                            src={
                                                item.image ||
                                                "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=300&q=80"
                                            }
                                            alt={item.title}
                                            className="h-24 w-24 shrink-0 rounded-md object-cover"
                                        />

                                        <div>
                                            <p className="text-[15px] text-[#52617c]">
                                                03 June 2025
                                            </p>

                                            <h3 className="mt-2 line-clamp-2 text-[17px] font-semibold leading-7">
                                                {item.title}
                                            </h3>
                                        </div>
                                    </Link>
                                ))}

                            </div>
                        </div>

                        {/* CATEGORIES */}
                        <div className="rounded-xl bg-white p-9 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">

                            <h2 className="text-2xl font-bold">
                                Categories
                            </h2>

                            <ul className="mt-7 space-y-4 text-[17px] text-[#52617c]">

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
                        <div className="rounded-xl bg-white p-9 shadow-[0_8px_35px_rgba(15,31,66,0.08)]">

                            <h2 className="text-2xl font-bold">
                                Popular Tags
                            </h2>

                            <div className="mt-7 flex flex-wrap gap-3">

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

            {/* FOOTER */}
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

export default BlogDetails;