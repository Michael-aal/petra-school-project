import { useEffect, useMemo, useRef, useState } from "react";
import { Search, UserPlus, Users, Clock3, CheckCircle2, X } from "lucide-react";
import { admissionApi } from "../../../../services/admissionApi";
import { authApi } from "../../../../services/authApi";
import useDialogAccessibility from "../../../../hooks/useDialogAccessibility";
import "../page-styles/ApplicantsPage.css";

const ENROLLABLE_STATUSES = new Set(["approved", "admission_offered", "passed"]);

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [savingId, setSavingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [schoolId, setSchoolId] = useState("");
  const [saving, setSaving] = useState(false);
  const dialogRef = useRef(null);
  const applicantNameRef = useRef(null);
  const [form, setForm] = useState({
    applicantName: "",
    guardianName: "",
    parentEmail: "",
    intendedClass: "",
    applicantGender: "",
  });

  useDialogAccessibility({
    open: showForm,
    onClose: () => setShowForm(false),
    dialogRef,
    initialFocusRef: applicantNameRef,
  });

  const loadApplicants = async () => {
    try {
      const response = await admissionApi.list({ limit: 200 });
      setApplicants(response.admissions || []);
    } catch (err) {
      setError(err.message || "Unable to load applicants.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    Promise.all([loadApplicants(), authApi.me()])
      .then(([, me]) => {
        if (mounted) setSchoolId(me?.user?.schoolId || me?.schoolId || "");
      })
      .catch(() => {});
    return () => { mounted = false; };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (!schoolId) throw new Error("School context is missing. Please refresh and sign in again.");
      const nameParts = form.applicantName.trim().split(/\s+/).filter(Boolean);
      if (nameParts.length < 2) throw new Error("Enter the applicant's full name.");
      const [firstName, ...lastParts] = nameParts;
      const lastName = lastParts.join(" ");
      await admissionApi.submit({
        ...form,
        schoolId: Number(schoolId),
        firstName,
        lastName,
        gender: form.applicantGender,
      });
      setForm({
        applicantName: "",
        guardianName: "",
        parentEmail: "",
        intendedClass: "",
        applicantGender: "",
      });
      setShowForm(false);
      setLoading(true);
      await loadApplicants();
    } catch (err) {
      setError(err.message || "Unable to create applicant.");
    } finally {
      setSaving(false);
    }
  };

  const updateApplicant = async (applicant, action) => {
    setSavingId(applicant.id);
    setError("");
    try {
      const response =
        action === "approve"
          ? await admissionApi.approve(applicant.id)
          : action === "reject"
            ? await admissionApi.reject(
                applicant.id,
                "Rejected by school administrator",
              )
            : await admissionApi.enroll(applicant.id, {
                className: applicant.intendedClass,
              });
      const updated = response.admission;
      setApplicants((current) =>
        current.map((item) =>
          item.id === applicant.id ? { ...item, ...updated } : item,
        ),
      );
    } catch (err) {
      setError(err.message || "Unable to update applicant.");
    } finally {
      setSavingId(null);
    }
  };

  const filteredApplicants = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return applicants;
    return applicants.filter((applicant) => {
      const values = [
        applicant.applicantName,
        applicant.applicantId,
        applicant.admissionCode,
        applicant.applicationCode,
        applicant.parentEmail,
      ];
      return values.some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(normalizedQuery),
      );
    });
  }, [applicants, query]);

  const pendingCount = applicants.filter((item) => item.status === "pending").length;
  const approvedCount = applicants.filter((item) => item.status === "approved").length;
  const enrolledCount = applicants.filter((item) => item.status === "enrolled").length;

  return (
    <div className="dashboard-page applicants-page">
      <header className="applicants-hero">
        <div>
          <p className="dashboard-page-label">Students / Admissions</p>
          <h1>Applicants</h1>
          <p>
            Review submitted admission records and enroll approved applicants without re-entering their details.
          </p>
        </div>
        <button type="button" className="applicants-primary-action" onClick={() => setShowForm(true)}>
          <UserPlus size={17} /> New applicant
        </button>
      </header>

      <section className="applicants-stats" aria-label="Applicant summary">
        <article>
          <Users size={18} />
          <div>
            <strong>{applicants.length}</strong>
            <span>Total applicants</span>
          </div>
        </article>
        <article>
          <Clock3 size={18} />
          <div>
            <strong>{pendingCount}</strong>
            <span>Awaiting review</span>
          </div>
        </article>
        <article>
          <CheckCircle2 size={18} />
          <div>
            <strong>{approvedCount + enrolledCount}</strong>
            <span>Approved / enrolled</span>
          </div>
        </article>
      </section>

      {showForm ? (
        <div className="applicants-modal-overlay" onClick={() => setShowForm(false)}>
          <section ref={dialogRef} className="applicants-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="applicant-dialog-title" tabIndex={-1}>
            <header className="applicants-modal-header">
              <h2 id="applicant-dialog-title">New applicant</h2>
              <button type="button" className="applicants-modal-close" onClick={() => setShowForm(false)} aria-label="Close form">
                <X size={18} />
              </button>
            </header>
            <form className="applicants-form" onSubmit={handleSubmit}>
              <label>
                <span>Applicant name</span>
                <input ref={applicantNameRef} required value={form.applicantName} onChange={(event) => setForm({ ...form, applicantName: event.target.value })} placeholder="Enter full name" />
              </label>
              <label>
                <span>Guardian name</span>
                <input value={form.guardianName} onChange={(event) => setForm({ ...form, guardianName: event.target.value })} placeholder="Optional" />
              </label>
              <label>
                <span>Parent email</span>
                <input type="email" value={form.parentEmail} onChange={(event) => setForm({ ...form, parentEmail: event.target.value })} placeholder="Optional" />
              </label>
              <label>
                <span>Intended class</span>
                <input value={form.intendedClass} onChange={(event) => setForm({ ...form, intendedClass: event.target.value })} placeholder="e.g. Basic 1" />
              </label>
              <label>
                <span>Gender</span>
                <select required value={form.applicantGender} onChange={(event) => setForm({ ...form, applicantGender: event.target.value })}>
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </label>
              <footer className="applicants-form-actions">
                <button type="button" className="applicants-cancel" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="applicants-submit" disabled={saving} aria-busy={saving}>{saving ? "Saving..." : "Create applicant"}</button>
              </footer>
            </form>
          </section>
        </div>
      ) : null}

      <section className="applicants-panel">
        <div className="applicants-toolbar">
          <div>
            <h2>Admission records</h2>
            <p>Permanent applicant IDs remain attached to each submission.</p>
          </div>
          <label className="applicants-search">
            <Search size={16} />
            <span className="sr-only">Search applicants</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, ID or email"
            />
          </label>
        </div>

        {loading ? (
          <div className="applicants-state">Loading applicants...</div>
        ) : null}
        {error ? (
          <div className="applicants-state applicants-state-error" role="alert" aria-live="assertive">{error}</div>
        ) : null}

        {!loading && !error && applicants.length === 0 ? (
          <div className="applicants-state">
            No applicants have been submitted yet.
          </div>
        ) : null}

        {!loading &&
        !error &&
        applicants.length > 0 &&
        filteredApplicants.length === 0 ? (
          <div className="applicants-state">No applicants match “{query}”.</div>
        ) : null}

        {!loading && !error && filteredApplicants.length > 0 ? (
          <div className="applicants-list">
            {filteredApplicants.map((applicant) => {
              const machineId =
                applicant.applicantId ||
                applicant.admissionCode ||
                applicant.applicationCode ||
                applicant.id;
              const canEnroll = ENROLLABLE_STATUSES.has(String(applicant.status || "").toLowerCase());
              return (
                <article className="applicant-row" key={applicant.id}>
                  <div className="applicant-avatar">
                    {(applicant.applicantName || "U").slice(0, 1).toUpperCase()}
                  </div>
                  <div className="applicant-main">
                    <strong>
                      {applicant.applicantName || "Unnamed applicant"}
                    </strong>
                    <span>
                      {applicant.parentEmail || "No parent email provided"}
                    </span>
                  </div>
                  <div className="applicant-id">
                    <small>Applicant ID</small>
                    <strong>{machineId}</strong>
                  </div>
                  <span
                    className={`applicant-status applicant-status-${applicant.status || "pending"}`}
                  >
                    {applicant.status || "Pending"}
                  </span>
                  <div className="applicant-actions">
                    {applicant.status === "pending" ? (
                      <>
                        <button
                          type="button"
                          className="applicant-more applicant-approve"
                          disabled={savingId === applicant.id}
                          onClick={() => updateApplicant(applicant, "approve")}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="applicant-more applicant-reject"
                          disabled={savingId === applicant.id}
                          onClick={() => updateApplicant(applicant, "reject")}
                        >
                          Reject
                        </button>
                      </>
                    ) : null}
                    {canEnroll ? (
                      <button
                        type="button"
                        className="applicant-more"
                        disabled={savingId === applicant.id}
                        onClick={() => updateApplicant(applicant, "enroll")}
                      >
                        Enroll
                      </button>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </section>
    </div>
  );
}
