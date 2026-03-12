<template>
  <div class="flex">

    <!-- SIDEBAR -->
    <BaseSidebar
      title="Paysan"
      :menu="menu"
      color="bg-green-500"
      activeColor="bg-green-400 text-white"
    />

    <!-- MAIN -->
    <div class="ml-64 w-full">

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
  { label: "Dashboard", to: "/paysan/dashboard", icon: "fa-solid fa-leaf" },
  { label: "Experts", to: "/paysan/experts", icon: "fa-solid fa-user-farmer" },
  { label: "Consultations", to: "/paysan/consultations", icon: "fa-solid fa-list" },
  { label: "Messages", to: "/paysan/messages", icon: "fa-regular fa-comments" },
  { label: "Profil", to: "/paysan/profil", icon: "fa-regular fa-user" },
];

const pageTitle = computed(() => route.meta.title || "Paysan");

const pageAnimation = computed(() =>
  "animate-[fadeIn_0.4s_ease-in-out]"
);
</script>

<style>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
