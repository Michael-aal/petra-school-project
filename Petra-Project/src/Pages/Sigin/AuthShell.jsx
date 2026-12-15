import { NuvoraLogo } from "./NuvoraLogo";

export default function AuthShell({ children, footnote, variant = "" }) {
  return (
    <main className="auth-page">
      <section className={`auth-shell ${variant ? `auth-shell--${variant}` : ""}`}>
        <div className="auth-content-column">
          <header className="auth-brand-header">
            <div className="auth-brand-row">
              <div className="auth-brand-mark"><NuvoraLogo size={20} /></div>
              <div>
                <p className="auth-brand">Petra</p>
                <p className="auth-brand-sub">The school operating system</p>
              </div>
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
