import { CheckCircle2, ShieldCheck, GraduationCap, ChartNoAxesCombined } from "lucide-react";

const NuvoraLogo = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <title>Petra</title>
    <g fill="currentColor" stroke="none">
      <path d="M12 3L2 8l10 5 10-5-10-5z" />
      <path d="M6.5 11.2c-.2.1-.5.3-.5.6v2.2c0 .7.9 1.6 2.8 2.6 1.8.9 4.2 1.4 6.2 1.4s4.4-.5 6.2-1.4c1.9-1 2.8-1.9 2.8-2.6v-2.2c0-.3-.3-.5-.5-.6L12 15l-5.5-3.8z" opacity="0.95" />
    </g>
    <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M12 4.2v6.2" /><path d="M12 9.8l3 1" />
    </g>
  </svg>
);

export default function AuthShell({ children, eyebrow, title, subtitle, footnote, variant = "" }) {
  const isRegistrationEntry = variant === "registration-entry";
  return (
    <main className="auth-page">
      <section className={`auth-shell ${variant ? `auth-shell--${variant}` : ""}`}>
        {!isRegistrationEntry && (
          <aside className="auth-visual-panel" aria-label="Petra platform introduction">
            <div className="auth-visual-brand">
              <div className="auth-visual-mark"><NuvoraLogo size={22} /></div>
              <div><strong>Petra</strong><span>School management, made clearer.</span></div>
            </div>
            <div className="auth-visual-copy">
              <span className="auth-visual-eyebrow">One connected school workspace</span>
              <h1>{title || "Everything your school needs, in one place."}</h1>
              <p>{subtitle || "A simpler way to keep school operations, learning and communication moving together."}</p>
            </div>
            <ul className="auth-visual-points">
              <li><ShieldCheck size={18} /> Secure access for every school role</li>
              <li><GraduationCap size={18} /> Connected learning and administration</li>
              <li><ChartNoAxesCombined size={18} /> Clearer insight into school activity</li>
            </ul>
          </aside>
        )}
        <div className="auth-content-column">
          <header className="auth-brand-header">
            <div className="auth-brand-row">
              <div className="auth-brand-mark"><NuvoraLogo size={20} /></div>
              <div><p className="auth-brand">Petra</p><p className="auth-brand-sub">The school operating system</p></div>
            </div>
          </header>
          <div className={`auth-card ${variant ? `auth-card--${variant}` : ""}`}>{children}</div>
          {footnote ? <p className="auth-footnote">{footnote}</p> : null}
          <p className="auth-copyright">Petra <span aria-hidden="true">·</span> School operating system</p>
        </div>
      </section>
    </main>
  );
}
