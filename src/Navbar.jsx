import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, User, Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import logo from "./images/logo.svg";

// Dropdown content, traced from the reference recording.
// (Blog's items weren't shown in the recording, so sensible defaults
// were used there to match the visual pattern of the other menus.)
const NAV_ITEMS = [
    {
        label: "Home",
        active: true,
        children: [
            { label: "Home Demo - 1" },
            { label: "Home Demo - 2" },
            { label: "Home Demo - 3" },
        ],
    },
    { label: "About Us" },
    {
        label: "Listings",
        children: [
            { label: "Listings" },
            { label: "Listing Left Sidebar" },
            { label: "Listing Right Sidebar" },
            { label: "Listings Details" },
        ],
    },
    {
        label: "Agents",
        children: [{ label: "Agents" }, { label: "Agents Details" }],
    },
    {
        label: "Pages",
        children: [
            { label: "How It Works", active: true },
            { label: "Testimonials" },
            { label: "FAQ" },
            { label: "My Account" },
            { label: "Terms & Conditions" },
            { label: "Privacy Policy" },
            { label: "Error" },
        ],
    },
    {
        label: "Blog",
        children: [
            { label: "Blog" },
            { label: "Blog Details" },
        ],
    },
    { label: "Contact Us" },
];

function Logo() {
    return (
        <a href="/" className="td-logo">
            <img src={logo} alt="Torado Logo" />
        </a>
    );
}

function DropdownMenu({ items }) {
    return (
        <ul className="td-dropdown">
            {items.map((item) => (
                <li key={item.label}>
                    <a
                        href={
                            item.label === "Blog"
                                ? "/blog"
                                : item.label === "Blog Details"
                                    ? "/blog-details"
                                    : "#"
                        }
                        className={item.active ? "is-active" : ""}
                    >
                        <span className="td-dash">—</span>
                        {item.label}
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [openMenu, setOpenMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileSubOpen, setMobileSubOpen] = useState(null);
    const closeTimer = useRef(null);

    useEffect(() => () => clearTimeout(closeTimer.current), []);

    const handleEnter = (label) => {
        clearTimeout(closeTimer.current);
        setOpenMenu(label);
    };

    const handleLeave = () => {
        closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

        .td-navbar * {
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        .td-navbar {
          background: #1A233A;
          position: relative;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          z-index: 1000;
        }

        .td-container {
          width: 100%;
          margin: 0;
          padding: 0 clamp(24px, 7.4vw, 150px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 92px;
        }

        .td-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .td-logo img {
            width: 150px;
            height: 100px;
            object-fit: contain;
        }

        .td-logo span {
          color: #FFFFFF;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.4px;
        }

        .td-menu {
          display: flex;
          align-items: center;
          gap: 30px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .td-menu > li {
          position: relative;
          height: 92px;
          display: flex;
          align-items: center;
        }

        .td-menu > li > a,
        .td-menu > li > button.td-link {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #FFFFFF;
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: color 0.25s ease;
          white-space: nowrap;
        }

        .td-menu > li > a:hover,
        .td-menu > li > button.td-link:hover,
        .td-menu > li > a.is-active,
        .td-menu > li > button.td-link.is-active {
          color: #F0555E;
        }

        .td-chevron {
          transition: transform 0.25s ease;
        }
        .td-menu > li.is-open .td-chevron {
          transform: rotate(180deg);
        }

        .td-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 230px;
          background: #FFFFFF;
          list-style: none;
          margin: 0;
          padding: 14px 0;
          border-radius: 6px;
          box-shadow: 0 25px 50px -12px rgba(10, 15, 30, 0.35);
          opacity: 0;
          visibility: hidden;
          transform: translateY(10px);
          transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s;
          z-index: 1100;
        }

        .td-menu > li.is-open .td-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .td-dropdown li a {
          display: flex;
          align-items: center;
          padding: 10px 28px;
          color: #667085;
          font-size: 14.5px;
          font-weight: 500;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s ease, padding-left 0.2s ease;
        }

        .td-dash {
          display: inline-block;
          width: 0;
          overflow: hidden;
          color: #F0555E;
          opacity: 0;
          transition: width 0.2s ease, opacity 0.2s ease, margin-right 0.2s ease;
          margin-right: 0;
        }

        .td-dropdown li a:hover,
        .td-dropdown li a.is-active {
          color: #F0555E;
          padding-left: 24px;
        }
        .td-dropdown li a:hover .td-dash,
        .td-dropdown li a.is-active .td-dash {
          width: 12px;
          opacity: 1;
          margin-right: 6px;
        }

        .td-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
        }

        .td-quick-contact {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #65A882;
          color: #FFFFFF;
          font-size: 14.5px;
          font-weight: 600;
          border: none;
          border-radius: 10px;
          padding: 15px 30px;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 10px 20px -6px rgba(101, 168, 130, 0.55);
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .td-quick-contact:hover {
          background: #55976F;
          transform: translateY(-2px);
        }

        .td-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #454E63;
          border: 1px solid rgba(255,255,255,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s ease;
        }
        .td-avatar:hover {
          background: #545F78;
        }

        .td-burger {
          display: none;
          background: none;
          border: none;
          color: #FFFFFF;
          cursor: pointer;
          padding: 6px;
        }

        .td-mobile-panel {
          display: none;
        }

        @media (max-width: 991px) {
          .td-menu,
          .td-actions .td-quick-contact {
            display: none;
          }
          .td-burger {
            display: inline-flex;
          }
          .td-container {
            height: 76px;
          }
          .td-mobile-panel {
            display: ${mobileOpen ? "block" : "none"};
            background: #1A233A;
            padding: 6px 24px 20px;
          }
          .td-mobile-panel ul {
            list-style: none;
            margin: 0;
            padding: 0;
          }
          .td-mobile-panel > ul > li {
            border-top: 1px solid rgba(255,255,255,0.08);
          }
          .td-mobile-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 0;
          }
          .td-mobile-row a,
          .td-mobile-row button {
            background: none;
            border: none;
            color: #FFFFFF;
            font-size: 15px;
            font-weight: 500;
            text-decoration: none;
            cursor: pointer;
            padding: 0;
          }
          .td-mobile-row a.is-active,
          .td-mobile-row button.is-active {
            color: #F0555E;
          }
          .td-mobile-sub {
            padding: 0 0 12px 14px;
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .td-mobile-sub a {
            color: #A9AFC0;
            font-size: 14px;
            text-decoration: none;
          }
          .td-mobile-sub a.is-active {
            color: #F0555E;
          }
          .td-mobile-quick {
            margin-top: 16px;
            width: 100%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #65A882;
            color: #FFFFFF;
            font-size: 14.5px;
            font-weight: 600;
            border: none;
            border-radius: 10px;
            padding: 14px 30px;
            cursor: pointer;
          }
        }
      `}</style>

            <nav className="td-navbar">
                <div className="td-container">
                    <Logo />

                    <ul className="td-menu">
                        {NAV_ITEMS.map((item) => {
                            if (!item.children) {
                                return (
                                    <li key={item.label}>
                                        <a
                                            href={item.label === "Home" ? "/" : "#"}
                                            className={item.active ? "is-active" : ""}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                );
                            }
                            return (
                                <li
                                    key={item.label}
                                    className={openMenu === item.label ? "is-open" : ""}
                                    onMouseEnter={() => handleEnter(item.label)}
                                    onMouseLeave={handleLeave}
                                >
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (item.label === "Home") {
                                                navigate("/");
                                            }
                                        }}
                                        className={`td-link ${(item.label === "Home" && location.pathname === "/") ||
                                                (item.label === "Blog" &&
                                                    location.pathname.startsWith("/blog"))
                                                ? "is-active"
                                                : ""
                                            }`}
                                    >
                                        {item.label}
                                        <ChevronDown size={14} className="td-chevron" />
                                    </button>
                                    <DropdownMenu items={item.children} />
                                </li>
                            );
                        })}
                    </ul>

                    <div className="td-actions">
                        <button type="button" className="td-quick-contact">
                            Quick Contact
                        </button>
                        <div className="td-avatar">
                            <User size={18} />
                        </div>
                        <button
                            type="button"
                            className="td-burger"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                <div className="td-mobile-panel">
                    <ul>
                        {NAV_ITEMS.map((item) => (
                            <li key={item.label}>
                                <div className="td-mobile-row">
                                    {item.children ? (
                                        <button
                                            type="button"
                                            className={item.active ? "is-active" : ""}
                                            onClick={() =>
                                                setMobileSubOpen((v) => (v === item.label ? null : item.label))
                                            }
                                        >
                                            {item.label}
                                        </button>
                                    ) : (
                                        <a
                                            href={item.label === "Home" ? "/" : "#"}
                                            className={item.active ? "is-active" : ""}
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                    {item.children && (
                                        <ChevronDown
                                            size={16}
                                            color="#A9AFC0"
                                            style={{
                                                transform: mobileSubOpen === item.label ? "rotate(180deg)" : "none",
                                                transition: "transform 0.2s ease",
                                            }}
                                            onClick={() =>
                                                setMobileSubOpen((v) => (v === item.label ? null : item.label))
                                            }
                                        />
                                    )}
                                </div>
                                {item.children && mobileSubOpen === item.label && (
                                    <div className="td-mobile-sub">
                                        {item.children.map((child) => (
                                            <a key={child.label} href="#" className={child.active ? "is-active" : ""}>
                                                {child.label}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                    <button type="button" className="td-mobile-quick">
                        Quick Contact
                    </button>
                </div>
            </nav>
        </>
    );
}