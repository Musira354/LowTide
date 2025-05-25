<template>
  <footer class="bg-lowtide-tan text-lowtide-black pt-16 pb-12">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Company info -->
        <div class="space-y-4">
          <h3 class="text-xl font-medium uppercase tracking-wider">Low Tide Leather</h3>
          <p class="text-sm">
            Handcrafted leather goods made with care and attention to detail.
          </p>
          <div class="flex space-x-4 pt-2">
            <a href="#" class="text-lowtide-black hover:text-lowtide-brown" aria-label="Instagram">
              <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.76 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="#" class="text-lowtide-black hover:text-lowtide-brown" aria-label="Facebook">
              <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a href="#" class="text-lowtide-black hover:text-lowtide-brown" aria-label="Pinterest">
              <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0a12 12 0 0 0-4.373 23.212c-.067-.636-.123-1.609.027-2.3.138-.634.901-4.039.901-4.039s-.23-.461-.23-1.143c0-1.069.618-1.868 1.389-1.868.655 0 .972.492.972 1.081 0 .658-.42 1.641-.636 2.553-.182.767.383 1.393 1.136 1.393 1.364 0 2.413-1.435 2.413-3.509 0-1.834-1.318-3.116-3.2-3.116-2.182 0-3.466 1.635-3.466 3.327 0 .658.252 1.365.574 1.752.064.076.073.144.055.222-.06.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.464-1.623-1.926-1.623-3.102 0-2.415 1.754-4.633 5.048-4.633 2.656 0 4.716 1.888 4.716 4.411 0 2.636-1.666 4.756-3.979 4.756-.776 0-1.509-.4-1.759-.878l-.477 1.816c-.173.666-.64 1.502-.954 2.012A12.01 12.01 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Shop links -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider mb-4">Shop</h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in shopLinks" :key="index">
              <NuxtLink :to="item.href" class="text-sm hover:text-lowtide-brown">
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Info links -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider mb-4">Information</h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in infoLinks" :key="index">
              <NuxtLink :to="item.href" class="text-sm hover:text-lowtide-brown">
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider mb-4">Newsletter</h3>
          <p class="text-sm mb-4">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <form @submit.prevent="subscribeToNewsletter" class="flex flex-col space-y-4">
            <input 
              type="email" 
              v-model="email"
              placeholder="Enter your email"
              class="px-4 py-2 bg-white text-lowtide-black focus:outline-none"
              required
            />
            <button 
              type="submit"
              class="bg-lowtide-black text-white px-4 py-2 text-sm uppercase tracking-wider hover:bg-lowtide-darkbrown transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div class="border-t border-lowtide-brown/20 mt-12 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <p class="text-sm">
            &copy; {{ new Date().getFullYear() }} Low Tide Leather. All rights reserved.
          </p>
          <div class="flex space-x-4 mt-4 md:mt-0">
            <NuxtLink to="/pages/privacy-policy" class="text-sm hover:text-lowtide-brown">
              Privacy Policy
            </NuxtLink>
            <NuxtLink to="/pages/terms-of-service" class="text-sm hover:text-lowtide-brown">
              Terms of Service
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue';

const email = ref('');

const shopLinks = [
  { name: 'All Products', href: '/collections/all' },
  { name: 'New Arrivals', href: '/collections/new-arrivals' },
  { name: 'Wallets', href: '/collections/wallets' },
  { name: 'Bags', href: '/collections/bags' },
  { name: 'Accessories', href: '/collections/accessories' },
];

const infoLinks = [
  { name: 'About Us', href: '/pages/about' },
  { name: 'Contact', href: '/pages/contact' },
  { name: 'Shipping & Returns', href: '/pages/shipping-returns' },
  { name: 'FAQ', href: '/pages/faq' },
];

function subscribeToNewsletter() {
  // In a real app, we would send this to a backend
  console.log('Subscribed with email:', email.value);
  // Reset form
  email.value = '';
  // Show success message
  alert('Thank you for subscribing to our newsletter!');
}
</script>