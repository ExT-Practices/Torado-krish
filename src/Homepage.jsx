import React from "react";

import heroImage from "./images/banner-image-4.jpg";
import heroSmallImage from "./images/banner-image-3.png";
import houseImage1 from "./images/banner-image-1.jpg";
import houseImage2 from "./images/banner-image-2.jpg";


export default function TorodoHomepage() {
    return (
        <div className="torado-wrap">
            <style>{`
        .torado-wrap{
          --navy:#101d38;
          --coral:#ef6a58;
          --sage:#7fb59b;
          --white:#ffffff;
          --muted:#c4cbdb;
          --muted-2:#8791a8;
          --text-dark:#0f1b33;

          font-family:'Poppins','Segoe UI',sans-serif;
          background:var(--navy);
          color:var(--white);
          position:relative;
          overflow:hidden;
          border-radius:12px;
        }

        .torado-wrap *{
          box-sizing:border-box;
        }

        .torado-wrap a{
          text-decoration:none;
          color:inherit;
        }

        .torado-wrap img{
          display:block;
          max-width:100%;
        }

        .torado-wrap button{
          font-family:inherit;
          cursor:pointer;
          border:none;
        }


        /* ================================
           BACKGROUND
        ================================= */

        .t-bg-pattern{
          position:absolute;
          inset:0;

          background-image:
            radial-gradient(
              circle at 15% 10%,
              rgba(255,255,255,0.03) 0,
              transparent 40%
            ),
            repeating-linear-gradient(
              0deg,
              rgba(255,255,255,0.02) 0 1px,
              transparent 1px 60px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(255,255,255,0.02) 0 1px,
              transparent 1px 60px
            );

          pointer-events:none;
        }


        /* ================================
           HEADER
        ================================= */

        .t-header{
          position:relative;
          z-index:50;

          display:flex;
          align-items:center;
          justify-content:space-between;

          padding:24px 64px;

          max-width:1600px;
          margin:0 auto;
        }

        .t-logo{
          display:flex;
          align-items:center;
          gap:10px;

          font-size:26px;
          font-weight:700;
          letter-spacing:-0.3px;
        }

        .t-logo-icon{
          width:34px;
          height:34px;

          border-radius:50%;

          flex-shrink:0;
          position:relative;

          background:
            linear-gradient(var(--coral),var(--coral))
              top left / 50% 50% no-repeat,

            linear-gradient(var(--white),var(--white))
              top right / 50% 50% no-repeat,

            linear-gradient(var(--coral),var(--coral))
              bottom left / 50% 50% no-repeat,

            linear-gradient(var(--navy),var(--navy))
              bottom right / 50% 50% no-repeat;
        }

        .t-nav{
          display:flex;
          align-items:center;
          gap:38px;
        }

        .t-nav-link{
          display:flex;
          align-items:center;
          gap:5px;

          font-size:15.5px;
          font-weight:500;

          color:var(--muted);
          white-space:nowrap;
        }

        .t-nav-link.active{
          color:var(--coral);
        }

        .t-nav-link svg{
          width:11px;
          height:11px;
          opacity:0.8;
        }

        .t-nav-right{
          display:flex;
          align-items:center;
          gap:16px;
        }

        .t-btn-quick{
          background:var(--sage);
          color:var(--white);

          font-weight:600;
          font-size:14.5px;

          padding:14px 26px;
          border-radius:8px;

          box-shadow:
            0 8px 20px rgba(127,181,155,0.25);
        }

        .t-avatar-btn{
          width:44px;
          height:44px;

          border-radius:50%;

          background:rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.15);

          display:flex;
          align-items:center;
          justify-content:center;
        }

        .t-avatar-btn svg{
          width:20px;
          height:20px;
          stroke:var(--white);
        }


        /* ================================
           HERO
        ================================= */

        .t-hero{
          position:relative;
          z-index:2;

          max-width:1600px;
          margin:0 auto;

          padding:48px 64px 0;

          display:grid;

          grid-template-columns:440px minmax(0,1fr);

          gap:52px;

          align-items:start;
        }


        /* LEFT IMAGE */

        .t-hero-left{
          position:relative;
        }

        .t-hero-left-img{
          width:100%;
          height:365px;

          border-radius:20px;
          overflow:hidden;

          box-shadow:
            0 30px 60px rgba(0,0,0,0.38);
        }

        .t-hero-left-img img{
          width:100%;
          height:100%;

          object-fit:cover;
          object-position:center;
        }


        /* PEOPLE */

        .t-people-row{
          display:flex;
          align-items:center;

          gap:18px;

          margin-top:26px;
          padding-left:2px;
        }

        .t-avatar-stack{
          display:flex;
          align-items:center;
        }

        .t-avatar-stack img{
          width:52px;
          height:52px;

          border-radius:50%;

          border:3px solid var(--navy);

          object-fit:cover;

          margin-left:-14px;
        }

        .t-avatar-stack img:first-child{
          margin-left:0;
        }

        .t-people-divider{
          width:1px;
          height:40px;

          background:rgba(255,255,255,0.22);
        }

        .t-people-text .num{
          font-size:20px;
          font-weight:700;

          color:#fff;
        }

        .t-people-text .desc{
          font-size:14px;

          color:#8791a8;

          margin-top:3px;
        }


        /* RIGHT HERO */

        .t-hero-right{
          position:relative;

          padding-top:5px;

          min-width:0;
        }


        /* HEADING */

        .t-hero-heading{
          position:relative;
          z-index:2;

          margin:0;

          max-width:780px;

          display:flex;
          flex-wrap:wrap;

          align-items:center;

          column-gap:20px;
          row-gap:4px;

          color:#fff;

          font-size:68px;
          line-height:1.02;

          letter-spacing:-2.5px;

          font-weight:800;
        }

        .t-hero-heading > span:first-child{
          width:100%;
        }

        .t-hero-heading > span:last-child{
          width:100%;
        }


        /* SMALL HOUSE IMAGE */

        .t-heading-badge{
          position:absolute;

          top:5px;
          right:70px;

          width:136px;
          height:68px;

          border-radius:40px;

          overflow:hidden;

          box-shadow:
            0 12px 30px rgba(0,0,0,0.35);
        }

        .t-heading-badge img{
          width:100%;
          height:100%;

          object-fit:cover;
        }


        /* DESCRIPTION */

        .t-hero-desc{
          position:relative;
          z-index:2;

          margin-top:30px;

          max-width:650px;

          font-size:16px;
          line-height:1.75;

          color:#c4cbdb;
        }


        /* CURVED LINE */

        .t-squiggle{
          position:absolute;

          left:35px;
          top:148px;

          width:90px;

          opacity:.55;

          z-index:1;
        }


        /* ================================
           SIDE BUTTONS
        ================================= */

        .t-side-buttons{
          position:absolute;

          right:-20px;
          top:8px;

          display:flex;
          flex-direction:column;

          gap:14px;

          z-index:10;
        }

        .t-side-btn{
          width:108px;
          min-height:86px;

          padding:15px 10px;

          background:#fff;
          color:#0f1b33;

          border-radius:16px;

          display:flex;
          flex-direction:column;

          align-items:center;
          justify-content:center;

          gap:8px;

          font-size:14px;
          font-weight:600;

          box-shadow:
            0 15px 35px rgba(0,0,0,.3);
        }

        .t-side-btn svg{
          width:21px;
          height:21px;
        }


        /* ================================
           DECORATIVE LINES
        ================================= */

        .t-scatter-lines{
          position:absolute;

          right:60px;
          top:340px;

          width:60px;

          opacity:0.6;
        }


        /* ================================
           SEARCH
        ================================= */

        .t-search-zone{
          position:relative;
          z-index:5;

          margin-top:46px;

          max-width:970px;
        }

        .t-tabs{
          display:flex;
          gap:10px;
        }

        .t-tab{
          background:rgba(255,255,255,0.07);

          border:1px solid rgba(255,255,255,0.10);

          color:#fff;

          font-weight:600;
          font-size:15px;

          padding:14px 32px;

          border-radius:10px 10px 0 0;
        }

        .t-tab.active{
          background:#ef6a58;

          border-color:#ef6a58;
        }


        .t-search-bar{
          min-height:72px;

          background:#fff;

          border-radius:0 15px 15px 15px;

          padding:10px;

          display:flex;

          align-items:stretch;

          box-shadow:
            0 25px 55px rgba(0,0,0,.35);
        }

        .t-search-field{
          flex:1;

          min-width:0;

          display:flex;

          align-items:center;

          gap:11px;

          padding:8px 20px;

          color:#0f1b33;

          font-size:15px;
          font-weight:500;

          position:relative;
        }

        .t-search-field.bordered::after{
          content:"";

          position:absolute;

          right:0;
          top:50%;

          transform:translateY(-50%);

          width:1px;
          height:30px;

          background:#e5e7eb;
        }

        .t-search-field svg{
          width:18px;
          height:18px;

          stroke:#9aa1b5;

          flex-shrink:0;
        }

        .t-search-field .caret{
          width:11px;
          height:11px;

          margin-left:auto;
        }

        .t-search-field span{
          color:#5c6377;
        }

        .t-btn-search{
          min-width:153px;

          background:#ef6a58;
          color:#fff;

          font-weight:600;
          font-size:15px;

          padding:0 30px;

          border-radius:11px;

          display:flex;

          align-items:center;
          justify-content:center;

          gap:9px;
        }

        .t-btn-search svg{
          width:17px;
          height:17px;

          stroke:#fff;
        }


        /* ================================
           IMAGE CARDS
        ================================= */

        .t-cards-row{
          display:grid;

          grid-template-columns:1.05fr 0.95fr;

          gap:24px;

          margin-top:-70px;

          padding-top:110px;

          max-width:1600px;

          margin-left:auto;
          margin-right:auto;

          padding-left:64px;
          padding-right:64px;

          align-items:start;
        }

        .t-card-img-only{
          border-radius:18px;

          overflow:hidden;

          height:430px;

          box-shadow:
            0 25px 55px rgba(0,0,0,0.4);
        }

        .t-card-img-only img{
          width:100%;
          height:100%;

          object-fit:cover;
        }


        /* PROPERTY CARD */

        .t-property-card{
          border-radius:18px;

          overflow:hidden;

          box-shadow:
            0 25px 55px rgba(0,0,0,0.4);

          background:var(--white);
        }

        .t-property-card .t-img-wrap{
          position:relative;

          height:270px;
        }

        .t-property-card .t-img-wrap img{
          width:100%;
          height:100%;

          object-fit:cover;
        }

        .t-badge-rent{
          position:absolute;

          top:18px;
          right:18px;

          background:var(--coral);
          color:var(--white);

          font-size:13px;
          font-weight:600;

          padding:8px 16px;

          border-radius:8px;
        }

        .t-property-info{
          padding:26px 28px 30px;

          color:var(--text-dark);
        }

        .t-property-info .loc{
          display:flex;
          align-items:center;

          gap:8px;

          color:var(--coral);

          font-size:13.5px;
          font-weight:600;

          margin-bottom:12px;
        }

        .t-property-info .loc svg{
          width:14px;
          height:14px;

          stroke:var(--coral);
        }

        .t-property-info h3{
          font-size:24px;
          font-weight:700;

          line-height:1.3;

          color:var(--text-dark);

          margin:0 0 14px;
        }

        .t-property-info p{
          font-size:14.5px;

          color:#7b8296;

          line-height:1.7;

          margin:0;
        }


        /* ================================
           SCROLL TOP
        ================================= */

        .t-scroll-top{
          position:absolute;

          right:32px;
          bottom:32px;

          width:52px;
          height:52px;

          border-radius:50%;

          background:rgba(255,255,255,0.06);

          border:2px solid var(--sage);

          display:flex;
          align-items:center;
          justify-content:center;

          z-index:100;
        }

        .t-scroll-top svg{
          width:20px;
          height:20px;

          stroke:var(--sage);
        }

        .t-spacer{
          height:60px;
        }


        /* ================================
           RESPONSIVE
        ================================= */

        @media (max-width:1200px){

          .t-header,
          .t-hero,
          .t-cards-row{
            padding-left:32px;
            padding-right:32px;
          }

          .t-nav{
            gap:20px;
          }

          .t-hero{
            grid-template-columns:390px minmax(0,1fr);

            gap:35px;
          }

          .t-hero-heading{
            font-size:58px;
          }

          .t-heading-badge{
            right:20px;
          }

          .t-side-buttons{
            right:-10px;
          }
        }


        @media (max-width:1100px){

          .t-header,
          .t-hero,
          .t-cards-row{
            padding-left:24px;
            padding-right:24px;
          }

          .t-nav{
            display:none;
          }

          .t-hero{
            grid-template-columns:1fr;
          }

          .t-hero-left-img{
            height:420px;
          }

          .t-hero-heading{
            font-size:52px;
          }

          .t-side-buttons{
            display:none;
          }

          .t-cards-row{
            grid-template-columns:1fr;

            margin-top:20px;

            padding-top:20px;
          }
        }


        @media (max-width:700px){

          .t-header{
            padding:20px;
          }

          .t-logo{
            font-size:22px;
          }

          .t-btn-quick{
            padding:12px 18px;
            font-size:13px;
          }

          .t-avatar-btn{
            width:40px;
            height:40px;
          }

          .t-hero{
            padding:30px 20px 0;

            display:block;
          }

          .t-hero-left-img{
            height:300px;
          }

          .t-hero-heading{
            font-size:40px;

            letter-spacing:-1.5px;

            margin-top:35px;
          }

          .t-heading-badge{
            width:100px;
            height:50px;

            right:0;
          }

          .t-hero-desc{
            font-size:14px;

            margin-top:24px;
          }

          .t-search-zone{
            margin-top:30px;
          }

          .t-search-bar{
            flex-direction:column;

            border-radius:0 12px 12px 12px;
          }

          .t-search-field{
            min-height:55px;
          }

          .t-search-field.bordered::after{
            display:none;
          }

          .t-btn-search{
            min-height:52px;
          }

          .t-cards-row{
            padding-left:20px;
            padding-right:20px;
          }
        }

      `}</style>


            {/* BACKGROUND */}
            <div className="t-bg-pattern" />


            {/* ================================
          HERO SECTION
      ================================= */}

            <section className="t-hero">

                {/* LEFT SIDE */}
                <div className="t-hero-left">

                    <div className="t-hero-left-img">
                        <img src={heroImage} alt="Dream house" />
                    </div>


                    {/* PEOPLE */}
                    <div className="t-people-row">

                        <div className="t-avatar-stack">

                            <img
                                src="https://randomuser.me/api/portraits/men/32.jpg"
                                alt="Happy homeowner"
                            />

                            <img
                                src="https://randomuser.me/api/portraits/men/45.jpg"
                                alt="Happy homeowner"
                            />

                            <img
                                src="https://randomuser.me/api/portraits/men/12.jpg"
                                alt="Happy homeowner"
                            />

                        </div>


                        <div className="t-people-divider" />


                        <div className="t-people-text">

                            <div className="num">
                                5k+ People
                            </div>

                            <div className="desc">
                                Successfully Getting House
                            </div>

                        </div>

                    </div>

                </div>


                {/* RIGHT SIDE */}
                <div className="t-hero-right">


                    {/* DECORATIVE CURVE */}
                    <svg
                        className="t-squiggle"
                        viewBox="0 0 100 140"
                        fill="none"
                        stroke="#ef6a58"
                        strokeWidth="2"
                    >
                        <path d="M60 10 C90 10 90 60 60 60 C30 60 30 100 60 100 C80 100 85 120 70 135" />
                    </svg>


                    {/* HEADING */}
                    <h1 className="t-hero-heading">
                        <span>
                            We Help To
                        </span>

                        <span className="t-heading-badge">
                            <img src={heroSmallImage} alt="Dream house" />
                        </span>

                        <span>
                            Build Your Dream
                        </span>
                    </h1>


                    {/* DESCRIPTION */}
                    <p className="t-hero-desc">
                        Proin gravida nibh vel velit auctor aliquet aenean sollicitudin
                        lorem quis bibendum auctor nisi elit consequat ipsum nec sagittis
                        sem nibh id elit dolore.
                    </p>


                    {/* FLOATING BUTTONS */}
                    <div className="t-side-buttons">


                        {/* DEMOS */}
                        <div className="t-side-btn">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M12 2 2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>

                            <span>
                                Demos
                            </span>

                        </div>


                        {/* DOCS */}
                        <div className="t-side-btn">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <path d="M14 2v6h6" />
                            </svg>

                            <span>
                                Docs
                            </span>

                        </div>


                        {/* BUY NOW */}
                        <div className="t-side-btn">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M6 2h12l2 6H4l2-6z" />
                                <path d="M4 8h16v12H4z" />
                            </svg>

                            <span>
                                Buy Now
                            </span>

                        </div>

                    </div>


                    {/* DECORATIVE LINES */}
                    <svg
                        className="t-scatter-lines"
                        viewBox="0 0 60 60"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="2"
                        opacity="0.5"
                    >
                        <path d="M5 40 L20 25" />
                        <path d="M15 45 L30 20" />
                        <path d="M25 48 L38 15" />
                    </svg>


                    {/* SEARCH */}
                    <div className="t-search-zone">


                        {/* BUY / SELL / RENT */}
                        <div className="t-tabs">

                            <button className="t-tab active">
                                Buy
                            </button>

                            <button className="t-tab">
                                Sell
                            </button>

                            <button className="t-tab">
                                Rent
                            </button>

                        </div>


                        {/* SEARCH BAR */}
                        <div className="t-search-bar">


                            {/* LOCATION */}
                            <div className="t-search-field bordered">

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>

                                <span>
                                    Location
                                </span>

                                <svg
                                    className="caret"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                >
                                    <path d="M6 9l6 6 6-6" />
                                </svg>

                            </div>


                            {/* PROPERTY */}
                            <div className="t-search-field bordered">

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M3 10.5 12 3l9 7.5" />
                                    <path d="M5 9.5V21h14V9.5" />
                                </svg>

                                <span>
                                    Property
                                </span>

                                <svg
                                    className="caret"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                >
                                    <path d="M6 9l6 6 6-6" />
                                </svg>

                            </div>


                            {/* PRICE */}
                            <div className="t-search-field">

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 6v12" />
                                    <path d="M15 9.5c0-1.4-1.3-2.5-3-2.5s-3 1.1-3 2.5 1.3 2.5 3 2.5 3 1.1 3 2.5-1.3 2.5-3 2.5-3-1.1-3-2.5" />
                                </svg>

                                <span>
                                    Price
                                </span>

                            </div>


                            {/* SEARCH BUTTON */}
                            <button className="t-btn-search">

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                >
                                    <circle cx="11" cy="11" r="7" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>

                                Search

                            </button>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================================
          IMAGE CARDS
      ================================= */}

            <section className="t-cards-row">


                {/* LEFT IMAGE */}
                <div className="t-card-img-only">
                    <img src={houseImage1} alt="Dream house" />
                </div>


                {/* RIGHT PROPERTY CARD */}
                <div className="t-property-card">

                    <div className="t-img-wrap">
                        <img src={houseImage2} alt="Dream house" />

                        <span className="t-badge-rent">
                            For Rent
                        </span>

                    </div>


                    <div className="t-property-info">

                        <div className="loc">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                strokeWidth="2"
                            >
                                <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>

                            64 1st Avenue, High Street

                        </div>


                        <h3>
                            Jakarta Garden City House Modern Building
                        </h3>


                        <p>
                            Nunc laor lectue dapibus maximus sapien and
                            tincidunted dolore magna.
                        </p>

                    </div>

                </div>

            </section>


            <div className="t-spacer" />


            {/* SCROLL TOP */}
            <div
                className="t-scroll-top"
                onClick={() =>
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    })
                }
            >

                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2.5"
                >
                    <path d="M12 19V5" />
                    <path d="M5 12l7-7 7 7" />
                </svg>

            </div>

        </div>
    );
}