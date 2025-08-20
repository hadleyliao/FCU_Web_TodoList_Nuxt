<template>
  <div class="bg-gray-100 min-h-screen">
    <nav class="bg-white shadow-md p-4 mb-4">
      <div class="container mx-auto flex justify-center space-x-4">
        <nuxt-link to="/todos" class="text-blue-500 hover:text-blue-700">All Todos</nuxt-link>
        <nuxt-link to="/todos/finished" class="text-blue-500 hover:text-blue-700">Finished Todos</nuxt-link>
      </div>
    </nav>
    <main class="container mx-auto p-4">
      <NuxtPage />
    </main>
  </div>
</template>