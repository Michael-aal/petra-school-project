import {
  ArrowRight,
  Building2,
  HeartHandshake,
  Layers3,
  ShieldCheck,
  Users,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "../Styles/Company.css";

const principles = [
  {
    icon: Users,
    title: "People before processes",
    text: "School leaders, teachers, parents and students need different tools. Each experience should feel relevant to the person using it.",
  },
  {
    icon: Layers3,
    title: "Connected by design",
    text: "Admissions, academics, finance and communication are part of the same school day. Their workflows should work together.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity at every step",
    text: "Useful information should be easy to find, easy to understand and available to the people who are authorized to use it.",
  },
];

export default function Company() {
  return (
    <main className="company-page">
      <div className="company-page__inner">
        <header className="company-page__hero">
          <p className="company-page__eyebrow">The thinking behind Nuvora</p>
          <h1>Better school days start with <em>better-connected work.</em></h1>
          <div className="company-page__intro-row">
            <p className="company-page__intro">
              Nuvora exists to give schools a clearer way to manage the work
              around learning — from the first admission enquiry to the daily
              activities that keep a school community moving.
            </p>
            <NavLink className="company-page__link" to="/solution">
              Explore the platform <ArrowRight size={16} />
            </NavLink>
          </div>
        </header>

        <section className="company-page__mission" aria-labelledby="company-mission-title">
          <div className="company-page__mission-icon"><Building2 size={25} /></div>
          <div>
            <p className="company-page__label">Our mission</p>
            <h2 id="company-mission-title">Technology should make school work feel more human, not more complicated.</h2>
            <p>
              Schools are communities, not spreadsheets. Nuvora brings the
              operational details closer to the people and decisions behind
              them, so teams can spend less effort switching between tools and
              more time supporting learners.
            </p>
          </div>
        </section>

        <section className="company-page__principles" aria-labelledby="company-principles-title">
          <div className="company-page__section-heading">
            <p className="company-page__eyebrow">What guides the product</p>
            <h2 id="company-principles-title">A practical platform, shaped around real school life.</h2>
          </div>
          <div className="company-page__principle-grid">
            {principles.map(({ icon: Icon, title, text }) => (
              <article className="company-page__principle-card" key={title}>
                <span className="company-page__principle-icon"><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="company-page__closing">
          <div>
            <span className="company-page__label">Let’s move school work forward</span>
            <h2>Have a school challenge worth solving?</h2>
            <p>Tell us what your community needs and let’s explore how Nuvora can help.</p>
          </div>
          <NavLink className="company-page__closing-link" to="/contact">
            Talk with our team <ArrowRight size={16} />
          </NavLink>
          <HeartHandshake className="company-page__closing-art" size={92} strokeWidth={1} aria-hidden="true" />
        </section>
      </div>
    </main>
  );
}
