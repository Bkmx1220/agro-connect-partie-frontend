<template>
  <div class="flex">

    <!-- SIDEBAR -->
    <BaseSidebar
      title="Admin"
      :menu="menu"
      color="bg-blue-700"
      activeColor="bg-blue-600 text-white"
    />

    <!-- MAIN -->
    <div class="ml-64 w-full">

      <!-- TOPBAR -->
      <BaseTopbar :pageTitle="pageTitle" />

      <main class="pt-20 p-6 min-h-screen bg-gray-50">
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
  { label: "Dashboard", to: "/admin/dashboard", icon: "fa-solid fa-chart-line" },
  { label: "Utilisateurs", to: "/admin/users", icon: "fa-solid fa-users" },
];

const pageTitle = computed(() => route.meta.title || "Admin");
</script>