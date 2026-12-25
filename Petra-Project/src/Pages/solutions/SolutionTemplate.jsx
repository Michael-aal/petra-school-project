import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers3,
  MessageCircle,
  Users,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "../../Styles/solutions.css";

function Hero({ data }) {
  const Icon = data.icon;

  return (
    <section className="marketing-header solution-template-header">
      <span className="marketing-badge" style={{ background: `${data.accent}1A`, color: data.accent }}>
        <Icon size={15} /> {data.eyebrow.toUpperCase()}
      </span>

      <h1 className="marketing-title">
        {data.title}
        <br />
        <span>for everyday school work</span>
      </h1>

      <p className="marketing-description">{data.summary}</p>

      <div className="marketing-actions">
        <NavLink to="/contact" className="marketing-btn marketing-btn-primary">
          Talk to us <ArrowRight size={16} />
        </NavLink>
        <a href="#faq" className="marketing-btn marketing-btn-secondary">
          View FAQs
        </a>
      </div>

      <div className="marketing-trust-bar">
        <div className="marketing-trust-item">
          <BookOpen size={15} />
          <span>Practical workflows</span>
        </div>
        <div className="marketing-trust-divider" />
        <div className="marketing-trust-item">
          <Users size={15} />
          <span>Designed for school teams</span>
        </div>
        <div className="marketing-trust-divider" />
        <div className="marketing-trust-item">
          <Layers3 size={15} />
          <span>Part of one platform</span>
        </div>
      </div>
    </section>
  );
}

function FeatureCards({ data }) {
  return (
    <section className="marketing-section">
      <div className="section-intro">
        <p className="landing-kicker">What you can do</p>
        <h2>Purpose-built tools for the work in front of you.</h2>
      </div>

      <div className="feature-grid solution-detail-grid">
        {data.highlights.map((item) => (
          <article key={item} className="marketing-card solution-detail-card">
            <div className="marketing-card-icon" style={{ background: `${data.accent}1A`, color: data.accent }}>
              <CheckCircle2 size={20} />
            </div>
            <h3 className="marketing-card-title">{item}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function Benefits({ data }) {
  return (
    <section className="marketing-section marketing-highlight-section">
      <div className="section-intro">
        <p className="landing-kicker">Why it helps</p>
        <h2>Less friction in the everyday workflow.</h2>
      </div>

      <div className="feature-grid highlight-grid solution-benefit-grid">
        {data.benefits.map((item) => (
          <article key={item} className="marketing-card highlight-card solution-benefit-card">
            <div className="marketing-card-icon highlight-icon" style={{ background: `${data.accent}1A`, color: data.accent }}>
              <CheckCircle2 size={18} />
            </div>
            <h3 className="marketing-card-title">{item}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function PreviewMockup({ index }) {
  return (
    <div className={`solution-preview-art solution-preview-art-${index + 1}`} aria-hidden="true">
      <div className="solution-preview-toolbar">
        <span className="solution-preview-brand"><i /> Nuvora workspace</span>
        <span className="solution-preview-toolbar-dots"><i /><i /><i /></span>
      </div>
      <div className="solution-preview-workspace">
        <aside className="solution-preview-rail">
          <i className="is-active" /><i /><i /><i />
        </aside>
        <div className="solution-preview-canvas">
          <div className="solution-preview-heading">
            <span />
            <i />
          </div>
          <div className="solution-preview-metrics">
            <span /><span /><span />
          </div>
          <div className="solution-preview-panels">
            <div className="solution-preview-chart">
              <div className="solution-preview-chart-lines"><i /><i /><i /></div>
              <div className="solution-preview-bars"><i /><i /><i /><i /><i /><i /></div>
            </div>
            <div className="solution-preview-list">
              <i /><i /><i /><i />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Screenshots({ data }) {
  return (
    <section className="marketing-section solution-previews-section">
      <div className="section-intro">
        <p className="landing-kicker">Illustrative product preview</p>
        <h2>See how the workflow comes together.</h2>
        <p className="section-subtext">
          These interface illustrations show the kinds of views this module is designed to support.
        </p>
      </div>

      <div className="feature-grid solution-preview-grid">
        {data.screenshots.map((item, index) => (
          <article key={item.title} className="marketing-card solution-preview-card">
            <PreviewMockup index={index} />
            <div className="solution-preview-copy">
              <h3 className="marketing-card-title">{item.title}</h3>
              <p className="marketing-card-text">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CTA({ data }) {
  return (
    <section className="marketing-section marketing-cta fparent-cta">
      <div className="cta-badge">
        <MessageCircle size={16} />
        <span>{data.badge}</span>
      </div>
      <h2 className="marketing-cta-title">Ready to explore {data.title}?</h2>
      <p className="marketing-cta-text">
        Let’s talk about the workflows your school needs and how this module fits into the wider Nuvora platform.
      </p>
      <div className="marketing-actions">
        <NavLink to="/contact" className="marketing-btn marketing-btn-primary cta-btn">
          Book a conversation <ArrowRight size={16} />
        </NavLink>
      </div>
    </section>
  );
}

function FAQ({ data }) {
  return (
    <section className="marketing-section" id="faq">
      <div className="section-intro">
        <p className="landing-kicker">Good to know</p>
        <h2>Questions about {data.title}.</h2>
      </div>

      <div className="solution-faq-list">
        {data.faq.map((item) => (
          <details key={item.question} className="solution-faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function SolutionTemplate({ data }) {
  return (
    <main className="marketing-page fsos solution-template-page">
      <Hero data={data} />
      <FeatureCards data={data} />
      <Benefits data={data} />
      <Screenshots data={data} />
      <CTA data={data} />
      <FAQ data={data} />
    </main>
  );
}
