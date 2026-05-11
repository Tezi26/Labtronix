"use client";

import "./navbar.css";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {

  const [openMenu, setOpenMenu] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const syncUser = () => {
      const login = localStorage.getItem("isLogin");
      const savedAvatar = localStorage.getItem("avatar");
      setIsLogin(login === "true");
      setAvatar(savedAvatar);
    };

    syncUser();
    window.addEventListener("storage", syncUser);
    window.addEventListener("userChanged", syncUser);

    // ✅ Deteksi mobile
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("userChanged", syncUser);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileMenu(false);
  };

  return (
    <>
      {/* OVERLAY */}
      <div
        className={`navOverlay ${mobileMenu ? "active" : ""}`}
        onClick={closeAll}
      />

      <nav className="navbar">

        {/* LEFT LOGO — ganti logo kalau mobile */}
        <div className="navLeft">
          <img
            src={isMobile ? "/mobileLogo.png" : "/logonix.png"}
            alt="LabTronix"
            className={isMobile ? "logoMobile" : "logoDesktop"}
          />
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="menuButton"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? "✕" : "☰"}
        </button>

        {/* CENTER MENU */}
        <div className={`navCenter ${mobileMenu ? "active" : ""}`}>

          {/* ABOUT */}
          <div className="dropdown">
            <button className="menuBtn" onClick={() => toggleMenu("about")}>
              About
              <svg
                className={`arrow ${openMenu === "about" ? "rotate" : ""}`}
                width="14" height="14" viewBox="0 0 24 24"
              >
                <path d="M6 9L12 15L18 9" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </button>

            {openMenu === "about" && (
              <div className="dropdownMenu" onClick={closeAll}>
                <Link href="/About">About us</Link>
                <Link href="/articless">Articles</Link>
              </div>
            )}
          </div>

          {/* SERVICES */}
          <div className="dropdown">
            <button className="menuBtn" onClick={() => toggleMenu("products")}>
              Services & Support
              <svg
                className={`arrow ${openMenu === "products" ? "rotate" : ""}`}
                width="14" height="14" viewBox="0 0 24 24"
              >
                <path d="M6 9L12 15L18 9" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </button>

            {openMenu === "products" && (
              <div className="dropdownMenu" onClick={closeAll}>
                <Link href="/history">History</Link>
                <Link href="/Discussions">Discussions</Link>
              </div>
            )}
          </div>

          <Link href="/Labtools" onClick={closeAll}>
            Lab Tools
          </Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="navRight">
          <Link href="/Contact" className="contactBtn" onClick={closeAll}>
            Contact Us →
          </Link>

          {isLogin && avatar ? (
            <Link href="/profile" className="profileIcon" onClick={closeAll}>
              <img src={avatar} alt="profile" className="avatar" />
            </Link>
          ) : (
            <Link href="/Role" className="profileIcon" onClick={closeAll}>
              👤
            </Link>
          )}
        </div>

      </nav>
    </>
  );
}
