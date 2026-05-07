<template>
  <div class="min-h-screen flex flex-col text-white">
    <header class="px-6 py-4 border-b border-gray-800 flex  justify-between items-center">
      <div class=" gap-2">
        <img src="../assets/logo.png" alt="duckops logo">
      </div>
      <div>
        <slot name="breadcrumb"></slot>
      </div>
    </header>

    <main class="flex-1 flex flex-col md:flex-row items-center">
      <slot name="body"></slot>
    </main>
  </div>
</template>
