import { useContext, useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, LogOut, Menu, Moon, Search, Settings, Sun, User as UserIcon } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import { authApi } from "../../services/authApi";
import { notificationApi } from "../../services/notificationApi";
import { getDisplayName, normalizeUser } from "../../utils/userProfile";
import { applyTheme, getInitialTheme, THEME_CHANGE_EVENT } from "../../utils/theme.js";
import UserAvatar from "../../components/UserAvatar";
import { normalizeRole } from "../../utils/roleAccess";
import CommandPalette from "../../components/CommandPalette/CommandPalette";
import { handleMenuKeyDown } from "../../hooks/useDialogAccessibility";
import "../../Styles/DashBoardLayout/TopNavbar.css";

export default function TopNavbar({ onToggle }) {
  const { userInfo, setUserInfo } = useContext(UserContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [dark, setDark] = useState(() => getInitialTheme() === "dark");
  const [unread, setUnread] = useState(Number(userInfo?.unreadNotifications || userInfo?.notificationCount || 0));
  const menuRef = useRef(null);
  const notificationRef = useRef(null);
  const menuTriggerRef = useRef(null);
  const notificationTriggerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const role = normalizeRole(userInfo?.role);
  const workspaceBase = role === "teacher" ? "/staff" : role === "parent" ? "/portal" : role === "student" ? "/student" : "/dashboard";
  const notificationsPath = role === "principal" ? "/dashboard/communication/notifications" : `${workspaceBase}/notifications`;
  const profilePath = role === "principal" ? "/dashboard/setup/profile" : `${workspaceBase}/profile`;
  const settingsPath = role === "principal" ? "/dashboard/settings" : `${workspaceBase}/settings`;

  useEffect(() => {
    const sync = (event) => setDark((event.detail || getInitialTheme()) === "dark");
    const syncStorage = (event) => {
      if (event.key !== "nuvora-theme") return;
      const theme = event.newValue === "dark" ? "dark" : "light";
      applyTheme(theme, { persist: false });
      setDark(theme === "dark");
    };
    window.addEventListener(THEME_CHANGE_EVENT, sync);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, sync);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (event.key === "Escape") {
        if (menuOpen) {
          setMenuOpen(false);
          window.requestAnimationFrame(() => menuTriggerRef.current?.focus());
        } else if (notificationsOpen) {
          setNotificationsOpen(false);
          window.requestAnimationFrame(() => notificationTriggerRef.current?.focus());
        } else {
          setPaletteOpen(false);
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, notificationsOpen]);

  useEffect(() => {
    const close = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
      if (notificationRef.current && !notificationRef.current.contains(event.target)) setNotificationsOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const frame = window.requestAnimationFrame(() => {
      menuRef.current?.querySelector('[role="menuitem"]')?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [menuOpen]);

  useEffect(() => {
    if (!notificationsOpen) return undefined;
    const frame = window.requestAnimationFrame(() => {
      notificationRef.current?.querySelector('[role="menuitem"]')?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [notificationsOpen]);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const result = await notificationApi.list({ page: 1, limit: 10 });
        if (active) setUnread(Array.isArray(result?.notifications) ? result.notifications.length : 0);
      } catch {}
    };
    poll();
    const timer = window.setInterval(poll, 30000);
    return () => { active = false; window.clearInterval(timer); };
  }, [location.pathname]);

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    applyTheme(next, { broadcast: true });
    setDark(next === "dark");
  };

  const logout = async () => {
    try { await authApi.logout(); } catch {}
    try { window.sessionStorage.removeItem("petra_user_info"); window.localStorage.removeItem("petra_user_info"); window.localStorage.removeItem("petra_selected_school_id"); } catch {}
    try { setUserInfo(normalizeUser({})); } catch {}
    navigate("/signin", { replace: true });
  };

  return (
    <>
      <header className="top-navbar">
        <div className="top-left">
          <button type="button" className="menu-btn" onClick={() => onToggle?.()} aria-label="Toggle sidebar">
            <Menu size={18} strokeWidth={2} aria-hidden="true" focusable="false" />
          </button>
          <button type="button" className="top-search" onClick={() => setPaletteOpen(true)} aria-label="Open command palette">
            <Search size={16} aria-hidden="true" focusable="false" />
            <span className="search-placeholder">Search modules, learners, actions...</span>
            <kbd>⌘K</kbd>
          </button>
        </div>
        <div className="top-right">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={dark}>
            {dark ? <Sun size={18} aria-hidden="true" focusable="false" /> : <Moon size={18} aria-hidden="true" focusable="false" />}
          </button>
          <div className="notification-menu" ref={notificationRef}>
            <button ref={notificationTriggerRef} type="button" className="icon-btn notification-button" onClick={() => setNotificationsOpen((value) => !value)} aria-expanded={notificationsOpen} aria-haspopup="menu" aria-controls="topbar-notifications-menu" aria-label="Notifications">
              <Bell size={18} aria-hidden="true" focusable="false" />
              {unread > 0 && <span className="nav-badge">{unread > 9 ? "9+" : unread}</span>}
            </button>
            {notificationsOpen && (
              <div id="topbar-notifications-menu" className="notification-dropdown" role="menu" aria-label="Notifications" onKeyDown={handleMenuKeyDown}>
                <div className="notification-header">
                  <strong>Notifications</strong>
                  <span>{unread} new</span>
                </div>
                <p>{unread ? "You have recent school updates to review." : "No new notifications."}</p>
                <button type="button" role="menuitem" className="notification-action" onClick={() => { setNotificationsOpen(false); navigate(notificationsPath); }}>
                  See all Notifications
                </button>
              </div>
            )}
          </div>
          <div className="user-menu" ref={menuRef}>
            <button ref={menuTriggerRef} type="button" className="user-info" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-haspopup="menu" aria-controls="topbar-account-menu">
              <UserAvatar user={userInfo} size={36} className="avatar" alt={getDisplayName(userInfo)} />
              <div className="user-meta">
                <strong>{getDisplayName(userInfo)}</strong>
                <span>{userInfo?.role || "Admin"}</span>
              </div>
              <ChevronDown size={15} aria-hidden="true" focusable="false" />
            </button>
            {menuOpen && (
              <div id="topbar-account-menu" className="account-dropdown" role="menu" aria-label="Account menu" onKeyDown={handleMenuKeyDown}>
                <div className="account-dropdown-header">
                  <UserAvatar user={userInfo} size={44} />
                  <div>
                    <strong>{getDisplayName(userInfo)}</strong>
                    <span>{userInfo?.email || "No email available"}</span>
                  </div>
                </div>
                <div className="account-dropdown-actions">
                  <button type="button" role="menuitem" onClick={() => navigate(profilePath)}><UserIcon size={16} aria-hidden="true" focusable="false" />Profile</button>
                  <button type="button" role="menuitem" onClick={() => navigate(settingsPath)}><Settings size={16} aria-hidden="true" focusable="false" />Settings</button>
                  <button type="button" role="menuitem" onClick={logout}><LogOut size={16} aria-hidden="true" focusable="false" />Logout</button>
                </div>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* Global Command Palette */}
      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} role={role} />
    </>
  );
}
