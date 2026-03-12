<template>
  <div id="app">

    <!-- NAVBAR GLOBALE -->
    <GlobalNavbar />

    <!-- CONTENU DES PAGES -->
    <router-view />

  </div>
</template>

<script setup>
import GlobalNavbar from "@/components/GlobalNavbar.vue";

</script>

<style>
/* IMPORTANT : Supprimer le fond blanc global */
body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
  background: transparent !important;
}

/* Le container global ne doit pas avoir de fond non plus */
#app {
  min-height: 100vh;
  background: transparent !important;
}
</style>
