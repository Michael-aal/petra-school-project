import { NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "../../Styles/components/Footer.css";

const footerGroups = [
  {
    title: "Platform",
    links: [
      ["For Schools", "/schools"],
      ["For Parents", "/parents"],
      ["For Students", "/students"],
      ["Explore Solutions", "/solution"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Nuvora", "/about"],
      ["Contact", "/contact"],
      ["Get Started", "/get-started"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <NavLink to="/" className="footer-logo">
              <span className="footer-logo-mark">N</span>
              <span>Nuvora</span>
            </NavLink>

            <p>
              A connected workspace for managing school operations,
              supporting learning and bringing school communities together.
            </p>

            <NavLink to="/get-started" className="footer-cta">
              Get started with Nuvora
              <ArrowUpRight size={17} />
            </NavLink>
          </div>

          <div className="footer-links">
            {footerGroups.map((group) => (
              <div className="footer-group" key={group.title}>
                <h3>{group.title}</h3>

                {group.links.map(([label, path]) => (
                  <NavLink to={path} key={path}>
                    {label}
                  </NavLink>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nuvora. All rights reserved.</span>
          <span>One connected workspace for every school.</span>
        </div>
      </div>
    </footer>
  );
}