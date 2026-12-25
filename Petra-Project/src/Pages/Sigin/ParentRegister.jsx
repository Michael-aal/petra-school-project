import { useContext, useEffect, useRef, useState } from "react";
import { Eye, EyeOff, LoaderCircle, Mail, Lock, UserRound, Phone } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "./AuthShell";
import { UserContext } from "../../context/UserContext";
import { authApi, readAuthToken, writeAuthToken } from "../../services/authApi";
import { normalizeUser } from "../../utils/userProfile";
import { getDashboardPathForRole, normalizeRole } from "../../utils/roleAccess";
import { getFieldAccessibility, getFieldErrorAccessibility } from "../../utils/formAccessibility";
import "../../Styles/Sigin/auth.css";

const initialForm = { fullName: "", email: "", phone: "", password: "", confirmPassword: "" };

export default function ParentRegister() {
  const { setUserInfo } = useContext(UserContext);
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const formRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    authApi.me().then((response) => {
      const role = normalizeRole(response?.user?.role);
      navigate(getDashboardPathForRole(role), { replace: true });
    }).catch(() => setCheckingSession(false));
  }, [navigate]);

  const handleChange = (e) => setForm((c) => ({ ...c, [e.target.name]: e.target.value }));
  const validate = () => {
    const next = {};
    if (!form.fullName) next.fullName = "Full name is required.";
    if (!form.email) next.email = "Email address is required.";
    if (!form.password) next.password = "Password is required.";
    if (form.password !== form.confirmPassword) next.confirmPassword = "Passwords do not match.";
    return next;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    const storedSchoolId = window.localStorage.getItem("petra_selected_school_id");
    const schoolId = Number.parseInt(String(storedSchoolId ?? ""), 10);
    if (!Number.isInteger(schoolId) || schoolId <= 0) {
      nextErrors.schoolId = "Please select a valid school before registering.";
    }
    setErrors(nextErrors);
    setServerError("");
    if (Object.keys(nextErrors).length) {
      window.requestAnimationFrame(() => {
        formRef.current?.querySelector('[aria-invalid="true"], .auth-alert')?.focus();
      });
      return;
    }
    setLoading(true);
    try {
      const response = await authApi.parentRegister({ ...form, role: "parent", schoolId });
      writeAuthToken(response?.token);
      setUserInfo(
        normalizeUser({
          ...(response?.user || {}),
          role: normalizeRole(response?.user?.role || "parent"),
        }),
      );
      navigate(getDashboardPathForRole(response?.user?.role || "parent"), { replace: true });
    } catch (error) {
      setServerError(error.data?.message || error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) return <main className="auth-page auth-page-loading"><LoaderCircle className="auth-spinner" size={34} /></main>;

  return (
    <AuthShell variant="parent-register" eyebrow="Parent registration" title="Create parent account" subtitle="Use your details to create a parent account." footnote="Already have an account? Sign in below.">
      <form ref={formRef} className="auth-form" onSubmit={handleSubmit} aria-busy={loading} noValidate>
        <div className="auth-form-header"><h1>Parent Registration</h1><p>Fill in your details to register.</p></div>
        {serverError ? <div className="auth-alert" role="alert" aria-live="assertive" tabIndex={-1}>{serverError}</div> : null}
        {errors.schoolId ? <div className="auth-alert" role="alert" aria-live="assertive" tabIndex={-1}>{errors.schoolId}</div> : null}
        <label className="auth-field"><span>Full Name <span aria-hidden="true">*</span></span><div className="auth-input-wrap"><UserRound size={18} aria-hidden="true" /><input name="fullName" value={form.fullName} onChange={handleChange} {...getFieldAccessibility("fullName", errors, true)} /></div>{errors.fullName ? <small {...getFieldErrorAccessibility("fullName")}>{errors.fullName}</small> : null}</label>
        <label className="auth-field"><span>Email Address <span aria-hidden="true">*</span></span><div className="auth-input-wrap"><Mail size={18} aria-hidden="true" /><input name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" {...getFieldAccessibility("email", errors, true)} /></div>{errors.email ? <small {...getFieldErrorAccessibility("email")}>{errors.email}</small> : null}</label>
        <label className="auth-field"><span>Phone Number</span><div className="auth-input-wrap"><Phone size={18} /><input name="phone" value={form.phone} onChange={handleChange} /></div></label>
        <label className="auth-field"><span>Password <span aria-hidden="true">*</span></span><div className="auth-input-wrap"><Lock size={18} aria-hidden="true" /><input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} autoComplete="new-password" {...getFieldAccessibility("password", errors, true)} /><button type="button" className="auth-eye-btn" onClick={() => setShowPassword((c) => !c)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{errors.password ? <small {...getFieldErrorAccessibility("password")}>{errors.password}</small> : null}</label>
        <label className="auth-field"><span>Confirm Password <span aria-hidden="true">*</span></span><div className="auth-input-wrap"><Lock size={18} aria-hidden="true" /><input name="confirmPassword" type={showConfirmPassword ? "text" : "password"} value={form.confirmPassword} onChange={handleChange} autoComplete="new-password" {...getFieldAccessibility("confirmPassword", errors, true)} /><button type="button" className="auth-eye-btn" onClick={() => setShowConfirmPassword((c) => !c)} aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} aria-pressed={showConfirmPassword}>{showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{errors.confirmPassword ? <small {...getFieldErrorAccessibility("confirmPassword")}>{errors.confirmPassword}</small> : null}</label>
        <button type="submit" className="auth-submit" disabled={loading}>{loading ? <><LoaderCircle className="auth-spin" size={18} />Creating account...</> : "Create Account"}</button>
        <p className="auth-switch">Back to <Link to="/signin">Login</Link></p>
      </form>
    </AuthShell>
  );
}
