<template>
  <div class="flex flex-col min-h-screen">
    <TheHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <TheFooter />
    <CartSidebar />
  </div>
</template>

<script setup>
// Import components
</script>