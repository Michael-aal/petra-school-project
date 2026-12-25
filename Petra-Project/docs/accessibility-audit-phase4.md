# Petra School Phase 4 Accessibility Audit

## Scope

This audit covered the latest `main` architecture and the five Petra workspaces:

- School Admin / Principal
- Teacher / Staff
- Student
- Parent
- Super Admin

The audit inspected authentication and registration, dashboard shell/navigation,
topbars, sidebars, forms, tables, dialogs, dropdowns, command palette,
notifications, loading/error/empty states, theme controls, and mobile navigation.

## Prioritized Findings

### Critical

1. Dialogs and overlays did not consistently trap keyboard focus, restore focus,
   or close with Escape.
2. Authentication validation did not announce field errors or move focus to the
   first invalid field.
3. The command palette exposed a visual list but did not expose keyboard-operable
   result buttons or a complete dialog focus lifecycle.

### High

1. Several modal and confirmation dialogs lacked `role="dialog"`,
   `aria-modal`, accessible names, and initial focus.
2. Topbar menus did not consistently support Arrow keys, Escape, or focus
   restoration.
3. Dashboard content did not use a `<main>` landmark.
4. Auth pages used heading levels that did not expose a meaningful page-level h1.
5. Icon-only actions and generic table row menus lacked reliable accessible names.

### Medium

1. Validation errors were not connected to inputs through `aria-describedby`.
2. Dynamic loading, success, and error states were not consistently announced.
3. Legacy CSS removed visible focus outlines in some controls.
4. Touch target sizes were inconsistent on coarse-pointer devices.
5. Tables and command palette results lacked complete semantic labeling.

### Low

1. Motion guardrails were fragmented across page styles.
2. Decorative icons were not consistently hidden from assistive technology.
3. Some status content relied on visual position or color alone.

## Root Causes

- Reusable dialog focus management did not exist.
- Form components used wrapper labels but did not connect errors or invalid state.
- Several legacy components used generic `div`/`button` patterns without
  menu/dialog semantics.
- Global heading rules used a light-only `!important` color.
- Focus and motion rules were duplicated across legacy stylesheets.
- Page shells used `div` containers instead of semantic landmarks.

## Files Changed

### Shared accessibility behavior

- `Petra-Project/src/hooks/useDialogAccessibility.js`
- `Petra-Project/src/utils/formAccessibility.js`
- `Petra-Project/src/Styles/petra-universal.css`

### Authentication and registration

- `Petra-Project/src/Pages/Sigin/SignIn.jsx`
- `Petra-Project/src/Pages/Sigin/Register.jsx`
- `Petra-Project/src/Pages/Sigin/ParentRegister.jsx`
- `Petra-Project/src/Pages/Sigin/StaffRegister.jsx`
- `Petra-Project/src/Pages/Sigin/TeacherApplicationForm.jsx`
- `Petra-Project/src/Styles/Sigin/auth.css`

### Navigation and shared UI

- `Petra-Project/src/App.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/GetStarted.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/DashboardHomePage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/PortailLinks/PortalLinksPage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/finance/WalletPage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/communication/MessagesPage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/AdminTopNavbar.jsx`
- `Petra-Project/src/Pages/DashboardLayout/TopNavbar.jsx`
- `Petra-Project/src/Pages/DashboardLayout/SidebarNav.jsx`
- `Petra-Project/src/components/CommandPalette/CommandPalette.jsx`
- `Petra-Project/src/components/EmptyState/EmptyState.jsx`
- `Petra-Project/src/components/ErrorBoundary/ErrorBoundary.jsx`
- `Petra-Project/src/components/PageLoadingFallback/PageLoadingFallback.jsx`
- `Petra-Project/src/context/ToastContext.jsx`

### Modals, menus, tables, and status states

- `Petra-Project/src/Pages/DashboardLayout/GenericListPage/GenericListPage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/SettingsPage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/students/ApplicantsPage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/finance/PaymentsPage.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/dev/SuperAdminDashboard.jsx`
- `Petra-Project/src/Pages/DashboardLayout/pages/communication/NotificationsPage.jsx`

## Implemented Fixes

- Added reusable dialog focus trapping, Escape handling, initial focus, and
  triggering-element focus restoration.
- Added reusable form-field accessibility props and error IDs.
- Added custom auth validation focus and announced field/server errors.
- Added required-field visibility and native `required` semantics.
- Added meaningful password visibility button names and pressed state.
- Changed auth page headings to h1.
- Added dialog semantics and focus management to command palette, settings
  deletion, generic list, applicants, payments, and super-admin create-school
  dialogs.
- Added keyboard Arrow/Home/End navigation to topbar and generic action menus.
- Added Escape handling and focus restoration to topbar menus and mobile sidebar.
- Added a dashboard `<main>` landmark.
- Added accessible names to icon-only generic actions.
- Added table labels and column scope.
- Added live status/error announcements to notifications, toast, loading,
  empty, success, and error states.
- Added a shared visible focus outline using canonical Petra focus tokens.
- Added coarse-pointer 44 × 44 target guardrails for critical controls.
- Added centralized reduced-motion guardrails.
- Scoped the global heading color override to the active theme.

## Tests Executed

### Automated project checks

- `npm.cmd run build` — passed; Vite built 366 modules.
- `npm.cmd run lint` — passed with exit code 0; 64 existing warnings and
  0 errors.
- Existing automated tests — not executed because
  `Petra-Project/package.json` has no `test` script and no frontend test files
  were found.

### Browser/manual checks

- Sign-in keyboard validation:
  - Submit without values moved focus to email.
  - Email and password errors were exposed as alerts.
  - `aria-invalid` and `aria-describedby` were present.
- Command palette:
  - Open moved focus to the search input.
  - Escape closed it and restored focus to the trigger.
  - Dialog role and `aria-modal` were present.
- Settings delete dialog:
  - Open moved focus to the confirmation input.
  - Escape closed it and restored focus to Delete Account.
- Admin topbar profile menu:
  - Open moved focus to Profile.
  - ArrowDown moved focus to Settings.
  - Escape closed it and restored focus to the profile trigger.
- Mobile sidebar:
  - Open exposed a dialog and moved focus to Close sidebar.
  - Escape closed it and restored focus to Toggle sidebar.
- Theme contrast samples:
  - Dark auth h1 / input-wrap contrast: approximately 17.88:1.
  - Light auth h1 / input-wrap contrast: approximately 8.89:1.
  - Dark auth input text / input background contrast: approximately 17.57:1.
- Focus visibility:
  - Keyboard focus showed a visible outline in light and dark themes.
- Reduced motion:
  - `prefers-reduced-motion: reduce` produced near-zero animation/transition
    durations and auto scroll behavior.
- Zoom/overflow:
  - A 200% CSS zoom sample showed no horizontal overflow.

### Limitations

- The integrated browser viewport could not be resized to the requested exact
  320, 375, 430, 768, 1024, and 1366 pixel matrix. It remained at its own
  fixed device viewport, so the exact responsive matrix was not claimed.
- No screen-reader binary was available, so screen-reader behavior was inspected
  through accessibility snapshots and ARIA semantics rather than a live
  screen-reader session.
- No axe or equivalent automated accessibility scanner was present in the
  repository, so no axe result is claimed.
- Backend API requests were unavailable for most dashboard data; authenticated
  data operations were not exercised.
- The existing forgot-password link still points to `#`/the sign-in route and
  no forgot-password workflow exists in the current application.

## Remaining Accessibility Risks

- A full WCAG 2.2 AA conformance statement is not appropriate without a
  screen-reader pass and a complete contrast audit across every workspace.
- Some legacy page-specific controls may still have local focus or contrast
  overrides that require route-by-route verification.
- The exact responsive matrix and 200% browser zoom need validation in a
  browser that permits viewport and zoom control.
- The forgot-password workflow remains a product limitation rather than an
  accessibility-only fix.
