import { useEffect, useState } from "react";
import { ArrowRight, ClipboardCheck, FileCheck2, MonitorPlay, ShieldCheck } from "lucide-react";
import { adminApi } from "../../../services/adminApi";
import "./page-styles/ExaminationPage.css";

export default function ExaminationPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [reportCardCount, setReportCardCount] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([
      adminApi.results({ limit: 100 }),
      adminApi.reportCards({ limit: 100 }),
    ])
      .then(([resultData, reportData]) => {
        if (!active) return;
        setResults(resultData.data?.results || []);
        setReportCardCount(Array.isArray(reportData.data) ? reportData.data.length : 0);
        setError("");
      })
      .catch((requestError) => {
        if (!active) return;
        setError(requestError.message || "Unable to load examination data.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const completedResults = results.filter((item) => item.resultState === "completed").length;
  const pendingResults = results.filter((item) => item.resultState === "pending").length;
  const highlights = [
    { label: "Completed results", value: loading ? "..." : String(completedResults), icon: ClipboardCheck, tone: "tone-teal" },
    { label: "Pending attempts", value: loading ? "..." : String(pendingResults), icon: MonitorPlay, tone: "tone-blue" },
    { label: "Report cards", value: loading ? "..." : String(reportCardCount), icon: FileCheck2, tone: "tone-rose" },
  ];

  return (
    <div className="dashboard-home examination-page">
      <section className="dashboard-home-header">
        <div>
          <h1>Examination</h1>
          <p>Manage CBT exams, results, and report cards with a more focused, premium admin experience.</p>
        </div>
        <div className="dashboard-home-session-pill">Assessment center</div>
      </section>

      <section className="dashboard-home-summary">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className="dashboard-home-summary-card">
              <div className="dashboard-home-summary-top">
                <div>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
                <div className={`dashboard-home-summary-icon ${item.tone}`}>
                  <Icon size={18} />
                </div>
              </div>
            </article>
          );
        })}
      </section>
      {error && <div className="alert alert-error" role="alert">{error}</div>}

      <section className="dashboard-home-content">
        <article className="dashboard-home-panel">
          <h2>Assessment readiness</h2>
          <div className="examination-page-card">
            <div className="examination-page-icon">
              <ShieldCheck size={18} />
            </div>
            <div>
              <strong>Secure and structured</strong>
              <p>Keep exam schedules, result processing, and report delivery consistent across every academic cycle.</p>
            </div>
          </div>
        </article>
        <article className="dashboard-home-panel">
          <h2>Upcoming handoff</h2>
          <ul className="examination-page-list">
            <li>Publish 2 exam timetables for the next round.</li>
            <li>Review result exceptions before release.</li>
            <li>Finalize report card templates for the term.</li>
          </ul>
          <button className="dashboard-home-summary-action tone-blue" type="button">
            <span>Open examination hub</span>
            <ArrowRight size={14} />
          </button>
        </article>
      </section>
    </div>
  );
}
