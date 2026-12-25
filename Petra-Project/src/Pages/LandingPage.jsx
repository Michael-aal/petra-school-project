import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Check,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  School,
  ShieldCheck,
  Users,
  WalletCards,
  CalendarCheck,
  LibraryBig,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "../Styles/LandingPage.css";

const features = [
  {
    icon: LayoutDashboard,
    title: "One connected workspace",
    text: "Bring the essential work of running a school into one clear, coordinated experience.",
    tone: "blue",
  },
  {
    icon: Users,
    title: "People and permissions",
    text: "Give leaders, staff, teachers, parents and students focused spaces for their roles.",
    tone: "violet",
  },
  {
    icon: ClipboardCheck,
    title: "Academics and results",
    text: "Keep attendance, assessments, grading and academic progress close together.",
    tone: "cyan",
  },
  {
    icon: WalletCards,
    title: "Finance with context",
    text: "Follow school fees, invoices and payment activity with a clearer financial picture.",
    tone: "amber",
  },
  {
    icon: MessageCircle,
    title: "Communication that connects",
    text: "Keep announcements, messages and important school updates within reach.",
    tone: "pink",
  },
  {
    icon: LibraryBig,
    title: "Resources for learning",
    text: "Organize digital resources and give learners a useful place to return to.",
    tone: "green",
  },
];

const roles = [
  {
    icon: School,
    title: "School leaders",
    text: "A clearer view of the people, priorities and operations that keep a school moving.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=85",
    alt: "Modern school building and campus",
    points: ["School-wide overview", "Staff and student records", "Operational reporting"],
  },
  {
    icon: GraduationCap,
    title: "Teachers",
    text: "Less time switching between tasks, and more room to focus on teaching.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=85",
    alt: "Teacher supporting students in a classroom",
    points: ["Classes and attendance", "Assessments and results", "Learning resources"],
  },
  {
    icon: Users,
    title: "Parents",
    text: "A more convenient way to stay informed about the school experience.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=85",
    alt: "Parent sharing a learning moment with a child",
    points: ["Academic updates", "Fees and payment history", "School notices"],
  },
  {
    icon: BookOpen,
    title: "Students",
    text: "A connected space for the information and resources that support learning.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    alt: "Students learning together in a bright classroom",
    points: ["Schedules and resources", "Assessments and results", "Academic progress"],
  },
];

const steps = [
  {
    number: "01",
    title: "Set up your school",
    text: "Shape your school profile, academic structure and everyday workspace.",
  },
  {
    number: "02",
    title: "Bring everyone in",
    text: "Connect the right people with role-based access and relevant information.",
  },
  {
    number: "03",
    title: "Keep the day moving",
    text: "Coordinate academics, communication, admissions and finance in one place.",
  },
];

const questions = [
  {
    question: "Who is Nuvora designed for?",
    answer: "Nuvora brings together school leaders, administrators, teachers, parents and students, with experiences shaped around each role.",
  },
  {
    question: "Can people use Nuvora on a phone?",
    answer: "Yes. The public website and school workspaces are designed to adapt to phones, tablets and desktop screens.",
  },
  {
    question: "Do all users see the same information?",
    answer: "No. Nuvora is built around role-aware access so people can work with the information relevant to their responsibilities.",
  },
  {
    question: "Where can I learn more about the platform?",
    answer: "Explore the platform pages from the navigation or use the get-started link to begin the school onboarding journey.",
  },
];

function MiniBar({ height }) {
  return <span className="preview-bar" style={{ height }} />;
}

function DashboardPreview() {
  return (
    <div className="landing-preview-wrap" aria-label="Illustrative preview of the Nuvora school workspace">
      <div className="preview-orb preview-orb-one" />
      <div className="preview-orb preview-orb-two" />
      <div className="preview-float preview-float-top">
        <span className="preview-float-icon"><CalendarCheck size={16} /></span>
        <span><b>School day</b><small>Everything in sync</small></span>
        <i />
      </div>
      <div className="preview-float preview-float-bottom">
        <span className="preview-float-icon preview-float-icon-soft"><ShieldCheck size={17} /></span>
        <span><b>Role-aware access</b><small>Information stays relevant</small></span>
      </div>

      <div className="preview-window">
        <div className="preview-window-top">
          <div className="preview-window-brand">
            <span className="preview-logo">N</span>
            <b>Nuvora</b>
          </div>
          <div className="preview-window-actions"><i /><i /><i /></div>
        </div>
        <div className="preview-workspace">
          <aside className="preview-sidebar">
            <span className="preview-side-active"><LayoutDashboard size={15} /></span>
            <span><Users size={15} /></span>
            <span><BookOpen size={15} /></span>
            <span><CreditCard size={15} /></span>
            <span><MessageCircle size={15} /></span>
          </aside>
          <div className="preview-main">
            <div className="preview-greeting">
              <div><small>YOUR SCHOOL WORKSPACE</small><h3>A clearer school day.</h3></div>
              <span className="preview-avatar">AD</span>
            </div>
            <div className="preview-summary">
              <div><span>Academics</span><b>On track</b><i className="summary-line summary-line-blue" /></div>
              <div><span>Attendance</span><b>Daily view</b><i className="summary-line summary-line-violet" /></div>
              <div><span>Finance</span><b>Up to date</b><i className="summary-line summary-line-cyan" /></div>
            </div>
            <div className="preview-content-grid">
              <div className="preview-chart-card">
                <div className="preview-card-heading"><b>School activity</b><span>Weekly view</span></div>
                <div className="preview-chart">
                  <div className="preview-chart-guides"><i /><i /><i /></div>
                  <div className="preview-bars">
                    <MiniBar height="43%" /><MiniBar height="66%" /><MiniBar height="54%" />
                    <MiniBar height="78%" /><MiniBar height="61%" /><MiniBar height="91%" />
                    <MiniBar height="73%" />
                  </div>
                </div>
                <div className="preview-week"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
              </div>
              <div className="preview-updates-card">
                <div className="preview-card-heading"><b>Recent updates</b><span>View all</span></div>
                <div className="preview-update"><i className="update-dot update-dot-blue" /><span><b>Results published</b><small>Academic office</small></span></div>
                <div className="preview-update"><i className="update-dot update-dot-violet" /><span><b>New announcement</b><small>School notice</small></span></div>
                <div className="preview-update"><i className="update-dot update-dot-cyan" /><span><b>Payment recorded</b><small>Finance office</small></span></div>
              </div>
            </div>
            <div className="preview-bottom-note"><span><i /> Workspace preview</span><span>Designed for every school day</span></div>
          </div>
        </div>
      </div>
      <div className="preview-caption"><span /> A connected view of school life</div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="landing-page">
      <section className="landing-hero landing-anchor" id="home">
        <div className="landing-hero-copy">
          <div className="landing-eyebrow"><span className="eyebrow-dot" /> THE SCHOOL MANAGEMENT PLATFORM</div>
          <h1>Bring your whole school <span>into focus.</span></h1>
          <p className="landing-text">
            Nuvora connects the people, learning and everyday operations behind a thriving school — in one clear, thoughtfully designed workspace.
          </p>
          <div className="landing-actions">
            <NavLink to="/get-started" className="landing-button landing-button-primary">
              Get started <ArrowRight size={17} />
            </NavLink>
            <a href="#platform" className="landing-button landing-button-secondary">
              Explore the platform <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-assurance">
            <span><Check size={15} /> Built around school workflows</span>
            <span><Check size={15} /> Designed for every screen</span>
          </div>
        </div>
        <DashboardPreview />
      </section>

      <section className="landing-capability-strip" aria-label="Connected school capabilities">
        <span>One connected workspace</span>
        <i />
        <span>Academics</span>
        <i />
        <span>People</span>
        <i />
        <span>Finance</span>
        <i />
        <span>Communication</span>
      </section>

      <section className="landing-section platform-section landing-anchor" id="platform">
        <div className="section-intro">
          <div>
            <p className="landing-kicker">A better way to run school</p>
            <h2 className="section-title">The important parts of school, working better together.</h2>
          </div>
          <p className="section-lead">From the front office to the classroom and home, Nuvora helps keep everyday work connected without making the experience feel complicated.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text, tone }) => (
            <article className="feature-card" key={title}>
              <div className={"feature-icon feature-icon-" + tone}><Icon size={21} strokeWidth={1.9} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="feature-card-mark"><ArrowUpRight size={16} /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section workflow-section landing-anchor" id="how-it-works">
        <div className="workflow-heading">
          <p className="landing-kicker">Simple by design</p>
          <h2 className="section-title">A connected system. A more confident school day.</h2>
          <p className="section-lead">A practical flow that helps your school get organized and keep moving.</p>
        </div>
        <div className="workflow-steps">
          {steps.map((step) => (
            <article className="workflow-step" key={step.number}>
              <span className="workflow-number">{step.number}</span>
              <div className="workflow-step-line" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section audience-section landing-anchor" id="roles">
        <div className="section-heading-centered">
          <p className="landing-kicker">One school. Every perspective.</p>
          <h2 className="section-title">Made for the people who make a school work.</h2>
          <p className="section-lead">Each person gets a focused experience, while the whole school stays connected.</p>
        </div>
        <div className="role-grid">
          {roles.map(({ icon: Icon, title, text, points, image, alt }) => (
            <article className="role-card" key={title}>
              <div className="role-image"><img src={image} alt={alt} loading="lazy" /></div>
              <div className="role-content">
                <div className="role-title-row"><span className="role-icon"><Icon size={19} /></span><h3>{title}</h3></div>
                <p>{text}</p>
                <ul>{points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

<section className="landing-showcase-section">
  <div className="landing-showcase-inner">
    <div className="showcase-copy">
      <p className="landing-kicker">Clarity you can act on</p>
      <h2>Less time searching. More time moving your school forward.</h2>
      <p>
        Keep important academic, administrative and financial information
        within reach. Nuvora is designed to help teams understand what is
        happening and take the next step with confidence.
      </p>

      <div className="showcase-checks">
        <span><Check size={16} /> Clear, role-based workspaces</span>
        <span><Check size={16} /> Connected school workflows</span>
        <span><Check size={16} /> Responsive across devices</span>
      </div>

      <NavLink to="/solution" className="showcase-link">
        Explore Nuvora solutions <ArrowRight size={16} />
      </NavLink>
    </div>

    <div className="showcase-visual">
      <div className="showcase-visual-top">
        <span className="showcase-mark">N</span>
      </div>

      <b>Nuvora workspace</b>
      <span className="showcase-status"><i /> Organized</span>

      <div className="showcase-stat-row">
        <div>
          <span>Academic records</span>
          <b><BookOpen size={16} /> Connected</b>
        </div>
        <div>
          <span>School operations</span>
          <b><LayoutDashboard size={16} /> In one place</b>
        </div>
      </div>

      <div className="showcase-table">
        <div className="showcase-table-head">
          <b>School activity</b>
          <span>Workspace overview</span>
        </div>

        <div className="showcase-table-row">
          <i className="table-icon table-icon-blue">
            <ClipboardCheck size={15} />
          </i>
          <span>
            <b>Academic progress</b>
            <small>Attendance, assessments and results</small>
          </span>
          <em>Academics</em>
        </div>

        <div className="showcase-table-row">
          <i className="table-icon table-icon-violet">
            <Users size={15} />
          </i>
          <span>
            <b>People and records</b>
            <small>Students, staff and families</small>
          </span>
          <em>Community</em>
        </div>

        <div className="showcase-table-row">
          <i className="table-icon table-icon-cyan">
            <CreditCard size={15} />
          </i>
          <span>
            <b>Financial activity</b>
            <small>Fees, invoices and payments</small>
          </span>
          <em>Finance</em>
        </div>
      </div>

      <div className="showcase-footnote">
        <ShieldCheck size={14} />
        Built around clear access and connected workflows
      </div>
    </div>
  </div>
</section>

      <section className="landing-section trust-section">
        <div className="trust-panel">
          <div className="trust-icon"><ShieldCheck size={25} /></div>
          <div className="trust-copy">
            <p className="landing-kicker">Trust is part of the experience</p>
            <h2>School information should be handled with care.</h2>
            <p>Nuvora is designed around role-aware access and clear workflows, helping people work with the school information they are authorized to use.</p>
          </div>
          <div className="trust-points">
            <span><Check size={15} /> Role-aware access</span>
            <span><Check size={15} /> Clear workflows</span>
            <span><Check size={15} /> Responsive experience</span>
          </div>
        </div>
      </section>

      <section className="landing-section faq-section landing-anchor" id="faq">
        <div className="section-heading-centered">
          <p className="landing-kicker">Good to know</p>
          <h2 className="section-title">Questions, answered.</h2>
          <p className="section-lead">A few helpful details before you get started.</p>
        </div>
        <div className="faq-grid">
          {questions.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}<span><ArrowUpRight size={16} /></span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="landing-cta landing-anchor" id="get-started">
        <div className="cta-orb" />
        <div className="cta-copy">
          <p className="landing-kicker">A clearer school day starts here</p>
          <h2>Bring your school together with Nuvora.</h2>
          <p>Take the next step toward a more connected school experience.</p>
        </div>
        <div className="cta-actions">
          <NavLink to="/get-started" className="landing-button landing-button-white">Get started <ArrowRight size={17} /></NavLink>
          <NavLink to="/signin" className="landing-button landing-button-ghost">Sign in</NavLink>
        </div>
      </section>
    </main>
  );
}
