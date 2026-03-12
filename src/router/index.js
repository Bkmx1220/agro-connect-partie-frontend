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

// Expert views
import DashboardExpert from "../views/expert/DashboardExpert.vue";
import ExpertConsultations from "../views/expert/ExpertConsultations.vue";
import ExpertMessages from "../views/expert/ExpertMessages.vue";
import ExpertProfil from "../views/expert/ExpertProfil.vue";

// Paysan views
import DashboardPaysan from "../views/paysan/DashboardPaysan.vue";
import PaysanConsultations from "../views/paysan/PaysanConsultations.vue";
import PaysanMessages from "../views/paysan/PaysanMessages.vue";
import PaysanProfil from "../views/paysan/PaysanProfil.vue";
import PaysanExperts from "../views/paysan/PaysanExperts.vue";

import Home from "../views/Home.vue";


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

  // ----- EXPERT -----
  {
    path: "/expert",
    component: ExpertLayout,
    meta: { requiresAuth: true, role: "expert" },
    children: [
      { path: "dashboard", component: DashboardExpert },
      { path: "consultations", component: ExpertConsultations },
      { path: "messages", component: ExpertMessages },
      { path: "profil", component: ExpertProfil },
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

  // 1. Si route protégée → vérifier auth
  if (to.meta.requiresAuth && !user) {
    return next("/login");
  }

  // 2. Vérifier le rôle (expert/paysan)
  if (to.meta.role && user && user.role !== to.meta.role) {
    return next("/login");
  }

  next();
});

export default router;
