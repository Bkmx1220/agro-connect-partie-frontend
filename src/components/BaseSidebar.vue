<template>
  <aside
    class="w-64 h-screen bg-white shadow-xl border-r flex flex-col fixed left-0 top-0
      transition-all duration-300 z-40"
  >
    <div class="px-6 py-6 flex items-center space-x-3">
      <div
        class="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white"
        :class="color"
      >
        {{ title[0] }}
      </div>
      <h1 class="text-xl font-bold text-gray-800">{{ title }}</h1>
    </div>

    <nav class="flex-1 px-4 space-y-2 mt-4">
      <router-link
        v-for="item in menu"
        :key="item.label"
        :to="item.to"
        class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 font-medium
              hover:bg-gray-100 transition"
        :class="$route.path === item.to ? activeColor : ''"
      >
        <i :class="item.icon"></i>
        {{ item.label }}
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
defineProps({
  title: String,
  menu: Array,
  color: String,
  activeColor: String,
});
</script>
