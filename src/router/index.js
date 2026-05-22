import { createRouter, createWebHistory } from "vue-router";

// Auth
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Consultation from "../views/Consultation.vue";
import ForgotPassword from "../views/ForgotPassword.vue";
import ResetPassword from "../views/ResetPassword.vue";

// Layouts
import ExpertLayout from "../layouts/ExpertLayout.vue";
import PaysanLayout from "../layouts/PaysanLayout.vue";
import AdminLayout from "../layouts/AdminLayout.vue"; // ✅ AJOUT

// Expert views
import DashboardExpert from "../views/expert/DashboardExpert.vue";
import ExpertConsultations from "../views/expert/ExpertConsultations.vue";
import ExpertMessages from "../views/expert/ExpertMessages.vue";
import ExpertProfil from "../views/expert/ExpertProfil.vue";
import ExpertModules from "../views/ExpertModules.vue";
import ModulesList from "../views/ModulesList.vue";

// Paysan views
import DashboardPaysan from "../views/paysan/DashboardPaysan.vue";
import PaysanConsultations from "../views/paysan/PaysanConsultations.vue";
import PaysanMessages from "../views/paysan/PaysanMessages.vue";
import PaysanProfil from "../views/paysan/PaysanProfil.vue";
import PaysanExperts from "../views/paysan/PaysanExperts.vue";
import PaysanModules from "../views/paysan/PaysanModules.vue";

// Éleveur views
import DashboardEleveur from "../views/eleveur/DashboardEleveur.vue";
import EleveurConsultation from "../views/eleveur/EleveurConsultation.vue";
import EleveurMessage from "../views/eleveur/EleveurMessage.vue";
import EleveurProfil from "../views/eleveur/EleveurProfil.vue";
import EleveurLayout from "../layouts/EleveurLayout.vue";
import EleveurExperts from "../views/eleveur/EleveurExperts.vue"

// ✅ ADMIN VIEWS
import AdminDashboard from "../views/admin/AdminDashboard.vue";
import AdminUsers from "../views/admin/AdminUsers.vue";

import Home from "../views/Home.vue";
import Waiting from "../views/Waiting.vue";
import Contact from "../views/Contact.vue";


// ------------------------------------------------------------------
// ROUTES
// ------------------------------------------------------------------

const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/consultation", component: Consultation },
  { path: "/forgot-password", component: ForgotPassword },
  { path: "/reset-password", component: ResetPassword },
  { path: "/waiting", component: Waiting },
  { path: "/contact", component: Contact },
  {path: "/paysan/modules", component: PaysanModules},


  // ----- EXPERT -----
  {
    path: "/expert",
    component: ExpertLayout,
    meta: { requiresAuth: true, role: "expert" },
    children: [
      { path: "dashboard", component: DashboardExpert },
      { path: "consultations", component: ExpertConsultations, meta: { title: "Consultations" } },
      { path: "messages", component: ExpertMessages, meta: { title: "Messages" } },
      { path: "profil", component: ExpertProfil, meta: { title: "Profil" } },
      { path: "modules", component: ExpertModules, meta: { title: "Modules" } },
      { path: "modules-list", component: ModulesList, meta: { title: "Liste des modules" } },

    ],
  },

  // ----- PAYSAN -----
  {
    path: "/paysan",
    component: PaysanLayout,
    meta: { requiresAuth: true, role: "paysan" },
    children: [
      { path: "dashboard", component: DashboardPaysan },
      { path: "experts", component: PaysanExperts },
      { path: "consultations", component: PaysanConsultations },
      { path: "messages", component: PaysanMessages },
      { path: "profil", component: PaysanProfil },
      { path: "modules", component: ExpertModules },
      { path: "modules", component: ModulesList },
    ],
  },

  // ----- ÉLEVEUR -----
  {
    path: "/eleveur",
    component: EleveurLayout,
    meta: { requiresAuth: true, role: "eleveur" },
    children: [
      { path: "dashboard", component: DashboardEleveur, meta: { title: "Dashboard" } },
      { path: "consultations", component: EleveurConsultation, meta: { title: "Consultations" } },
      { path: "messages", component: EleveurMessage, meta: { title: "Messages" } },
      { path: "profil", component: EleveurProfil, meta: { title: "Profil" } },
      { path: "experts", component: EleveurExperts },
    ],
  },

  // ----- ADMIN -----
  {
    path: "/admin",
    component: AdminLayout,
    meta: { requiresAuth: true, role: "admin" },
    children: [
      { path: "dashboard", component: AdminDashboard },
      { path: "users", component: AdminUsers },
    ],
  },
];


// ------------------------------------------------------------------
// ROUTER
// ------------------------------------------------------------------

const router = createRouter({
  history: createWebHistory(),
  routes,
});


// ------------------------------------------------------------------
// NAVIGATION GUARD (SECURITÉ PRINCIPALE)
// ------------------------------------------------------------------
router.beforeEach((to, from, next) => {
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  // 1. Si pas connecté
  if (to.meta.requiresAuth && !user) {
    return next("/login");
  }

  // 🔥 2. Si non validé → autoriser uniquement /waiting
  if (user && !user.is_verified) {
    if (to.path !== "/waiting") {
      return next("/waiting");
    } else {
      return next(); // 🔥 IMPORTANT
    }
  }

  // 3. Vérifier rôle
  if (to.meta.role && user && user.role !== to.meta.role) {
    return next("/login");
  }

  next();
});

export default router;