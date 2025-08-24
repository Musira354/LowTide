<template>
  <header class="bg-lowtide-offwhite z-10">
    <div class="container-custom">
      <div class="flex items-center justify-between py-6">
        <!-- Mobile menu button -->
        <button
          @click="isMenuOpen = !isMenuOpen"
          class="lg:hidden focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              v-if="!isMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <!-- Logo -->
        <NuxtLink
          class="flex-1 flex items-center space-x-4 justify-center lg:justify-start lg:flex-none"
          to="/"
        >
          <ralogohori  class="w-auto h-10" />
        </NuxtLink>

        <!-- Desktop navigation -->
        <nav class="hidden lg:flex space-x-8">
          <NuxtLink
            v-for="item in navItems"
            :key="item.name"
            :to="item.href"
            class="nav-link"
          >
            {{ item.name }}
          </NuxtLink>
        </nav>

        <!-- Cart and account icons -->
        <div class="flex items-center space-x-4">
          <button
            @click="openCart"
            class="focus:outline-none relative"
            aria-label="Shopping cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span
              v-if="cartCount > 0"
              class="absolute -top-2 -right-2 bg-lowtide-brown text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
            >
              {{ cartCount }}
            </span>
          </button>
          <NuxtLink
            to="/account"
            class="focus:outline-none"
            aria-label="Account"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </NuxtLink>
        </div>
      </div>

      <!-- Mobile navigation -->
      <div
        v-if="isMenuOpen"
        class="lg:hidden fixed inset-0 z-50 bg-lowtide-offwhite"
      >
        <div class="container-custom h-full flex flex-col">
          <div class="flex justify-between items-center py-6">
            <div></div>
            <!-- Empty div for spacing -->
            <NuxtLink
              to="/"
              class="text-xl font-semibold uppercase tracking-widest"
            >
              Rove Atelier
            </NuxtLink>
            <button
              @click="isMenuOpen = false"
              class="focus:outline-none"
              aria-label="Close menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <nav
            class="flex-1 flex flex-col items-center justify-center space-y-8 text-center"
          >
            <NuxtLink
              v-for="item in navItems"
              :key="item.name"
              :to="item.href"
              @click="isMenuOpen = false"
              class="text-lg uppercase tracking-wider"
            >
              {{ item.name }}
            </NuxtLink>
          </nav>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
  import { ref, computed } from "vue";
  import { useCartStore } from "~/stores/cart";
  import ralogohori from "~/assets/css/Untitled-1.svg";

  const cartStore = useCartStore();
  const isMenuOpen = ref(false);

  const navItems = [
    { name: "Shop", href: "/collections/all" },
    { name: "New Arrivals", href: "/collections/new-arrivals" },
    { name: "About", href: "/pages/about" },
    { name: "Contact", href: "/pages/contact" },
  ];

  const cartCount = computed(() => {
    return cartStore.items.length;
  });

  function openCart() {
    cartStore.toggleCart(true);
  }
</script>
