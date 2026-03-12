<template>
  <div class="flex">

    <!-- SIDEBAR -->
    <BaseSidebar
      title="Expert"
      :menu="menu"
      color="bg-green-700"
      activeColor="bg-green-600 text-white"
    />

    <!-- MAIN CONTENT -->
    <div class="ml-64 w-full">

      <!-- TOPBAR -->
      <BaseTopbar :pageTitle="pageTitle" />

      <main
        class="pt-20 p-6 min-h-screen bg-gray-50"
        :class="pageAnimation"
      >
        <!-- IMPORTANT : afficher les pages -->
        <router-view />
      </main>

    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import BaseSidebar from "@/components/BaseSidebar.vue";
import BaseTopbar from "@/components/BaseTopbar.vue";

const route = useRoute();

const menu = [
  { label: "Dashboard", to: "/expert/dashboard", icon: "fa-solid fa-chart-line" },
  { label: "Consultations", to: "/expert/consultations", icon: "fa-solid fa-stethoscope" },
  { label: "Messages", to: "/expert/messages", icon: "fa-regular fa-comments" },
  { label: "Profil", to: "/expert/profil", icon: "fa-regular fa-user" },
];

const pageTitle = computed(() => route.meta.title || "Expert");

const pageAnimation = computed(() => 
  "animate-[fadeIn_0.4s_ease-in-out]"
);
</script>
