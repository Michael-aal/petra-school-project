import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";
import { applyTheme, getInitialTheme, THEME_CHANGE_EVENT } from "../../utils/theme.js";

import "../../Styles/components/Navbar.css";

const NuvoraLogo = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <title>Nuvora</title>
    <g fill="currentColor" stroke="none">
      <path d="M12 3L2 8l10 5 10-5-10-5z" />
      <path d="M6.5 11.2c-.2.1-.5.3-.5.6v2.2c0 .7.9 1.6 2.8 2.6 1.8.9 4.2 1.4 6.2 1.4s4.4-.5 6.2-1.4c1.9-1 2.8-1.9 2.8-2.6v-2.2c0-.3-.3-.5-.5-.6L12 15l-5.5-3.8z" opacity="0.95" />
    </g>
    <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M12 4.2v6.2" />
      <path d="M12 9.8l3 1" />
    </g>
  </svg>
);

const publicLinks = [
  { label: "Schools", to: "/schools" },
  { label: "Parents", to: "/parents" },
  { label: "Students", to: "/students" },
  { label: "Platform", to: "/solution" },
  { label: "About", to: "/about" },
];

function linkClass({ isActive }) {
  return `nav-link${isActive ? " active" : ""}`;
}

function mobileLinkClass({ isActive }) {
  return `mobile-menu-link${isActive ? " active" : ""}`;
}

export default function Navbar() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => getInitialTheme() === "dark");

  useEffect(() => {
    const sync = (event) => setDark((event.detail || getInitialTheme()) === "dark");
    const syncStorage = (event) => {
      if (event.key !== "nuvora-theme") return;
      const theme = event.newValue === "dark" ? "dark" : "light";
      applyTheme(theme, { persist: false });
      setDark(theme === "dark");
    };
    window.addEventListener(THEME_CHANGE_EVENT, sync);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, sync);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const compactNavigation = window.innerWidth < 768;
      setIsMobile(compactNavigation);
      if (!compactNavigation) setMobileMenuOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    applyTheme(next, { broadcast: true });
    setDark(next === "dark");
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <div className="navbar-left">
          <NavLink to="/" className="navbar-logo" aria-label="Nuvora home" onClick={closeMobileMenu}>
            <NuvoraLogo size={20} />
            <span className="nuvora">Nuvora</span>
          </NavLink>

          {!isMobile && (
            <div className="nav-links">
              {publicLinks.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>

        <div className="navbar-right">
          <button
            type="button"
            className="navbar-theme-toggle"
            onClick={toggleTheme}
            aria-pressed={dark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>

          {!isMobile ? (
            <>
              <NavLink to="/signin" className="nav-sign-in">Sign in</NavLink>
              <NavLink to="/get-started" className="navbar-cta">Start your school <span aria-hidden="true">↗</span></NavLink>
            </>
          ) : (
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((previous) => !previous)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="public-mobile-menu"
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          )}
        </div>
      </div>

      {isMobile && mobileMenuOpen && (
        <div className="mobile-menu" id="public-mobile-menu">
          {publicLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={mobileLinkClass} onClick={closeMobileMenu}>
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/signin" className={mobileLinkClass} onClick={closeMobileMenu}>Sign in</NavLink>
          <NavLink to="/get-started" className="navbar-mobile-cta" onClick={closeMobileMenu}>
            Start your school <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      )}
    </nav>
  );
}
