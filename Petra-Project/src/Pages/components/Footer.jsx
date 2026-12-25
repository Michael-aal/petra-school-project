import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import "../../Styles/components/Footer.css";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Platform", "/solution"],
      ["For schools", "/schools"],
      ["For parents", "/parents"],
      ["For students", "/students"],
    ],
  },
  {
    title: "Nuvora",
    links: [
      ["Company", "/company"],
      ["About us", "/about"],
      ["Contact", "/contact"],
      ["Sign in", "/signin"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <NavLink to="/" className="footer-brand-link" aria-label="Nuvora home">
              <span className="footer-brand-mark">N</span>
              <span>Nuvora</span>
            </NavLink>
            <p>
              A connected workspace for the people, learning and everyday
              operations behind a thriving school.
            </p>
            <NavLink to="/get-started" className="footer-start-link">
              Explore Nuvora <ArrowUpRight size={15} />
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
          <span>© {new Date().getFullYear()} Nuvora</span>
          <span>Built around the work that matters in schools.</span>
        </div>
      </div>
    </footer>
  );
}
