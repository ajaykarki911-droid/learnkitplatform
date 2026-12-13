/* ============================================================
   LearnKit — prototype auth & subscription state
   IMPORTANT: this is a front-end-only demo for a college project.
   "Accounts" live in this browser's localStorage only — there is
   no real server, database or password security here. Do not use
   real passwords or personal data when demoing this prototype.
   ============================================================ */

const LK_PLANS = {
  free:   { name: "Free Preview", price: "Rs 0" },
  monthly:{ name: "Student Monthly", price: "Rs 299/mo" },
  yearly: { name: "Student Yearly", price: "Rs 2,499/yr" },
  school: { name: "School Partner", price: "Custom" }
};

function lkGetUser() {
  try { return JSON.parse(localStorage.getItem('lk_user') || 'null'); }
  catch (e) { return null; }
}

function lkSaveUser(user) {
  localStorage.setItem('lk_user', JSON.stringify(user));
}

function lkSignUp(name, email, plan) {
  const user = {
    name: name,
    email: email,
    plan: plan || 'free',
    subscribed: (plan && plan !== 'free') ? true : false,
    joined: new Date().toISOString().slice(0,10),
    completed: []
  };
  lkSaveUser(user);
  return user;
}

function lkLogIn(email) {
  // Demo-only: "logging in" just loads (or creates) the local profile by email.
  let user = lkGetUser();
  if (!user || user.email !== email) {
    user = lkSignUp(email.split('@')[0], email, 'free');
  }
  return user;
}

function lkLogOut() {
  localStorage.removeItem('lk_user');
}

function lkSetPlan(plan) {
  let user = lkGetUser();
  if (!user) return null;
  user.plan = plan;
  user.subscribed = plan !== 'free';
  lkSaveUser(user);
  return user;
}

function lkMarkComplete(topicId) {
  let user = lkGetUser();
  if (!user) return;
  if (!user.completed.includes(topicId)) {
    user.completed.push(topicId);
    lkSaveUser(user);
  }
}

// ---- Admin (hardcoded demo credentials, front-end only) ----
const LK_ADMIN_EMAIL = "admin@learnkit.com.np";
const LK_ADMIN_PASSWORD = "learnkit2026";

function lkAdminLogIn(email, password) {
  if (email === LK_ADMIN_EMAIL && password === LK_ADMIN_PASSWORD) {
    sessionStorage.setItem('lk_admin', '1');
    return true;
  }
  return false;
}

function lkAdminIsLoggedIn() {
  return sessionStorage.getItem('lk_admin') === '1';
}

function lkAdminLogOut() {
  sessionStorage.removeItem('lk_admin');
}

// ---- Nav auth-state rendering (shared across pages) ----
function lkRenderNavAuth(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const user = lkGetUser();
  if (user) {
    el.innerHTML =
      '<a href="dashboard.html" class="nav-user">' + lkEscape(user.name || user.email) + '</a>';
  } else {
    el.innerHTML = '<a href="auth.html" class="btn btn-ghost btn-small">Log in</a>';
  }
}

function lkEscape(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}
