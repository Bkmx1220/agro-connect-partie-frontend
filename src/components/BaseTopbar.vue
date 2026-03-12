<template>
  <header
    class="fixed left-64 right-0 top-0 h-16 bg-white shadow-sm border-b
           flex items-center justify-between px-6 z-30"
  >
    <div class="font-semibold text-gray-700 text-lg">
      {{ pageTitle }}
    </div>

    <div class="flex items-center space-x-4">
      <i class="fa-regular fa-bell text-xl text-gray-600 hover:text-gray-800 cursor-pointer"></i>

      <div class="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
        <i class="fa-regular fa-user"></i>
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  pageTitle: String,
});
</script>
