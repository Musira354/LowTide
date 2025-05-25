<template>
  <div class="relative">
    <div class="w-full h-screen max-h-[800px] overflow-hidden">
      <img 
        :src="currentHero.image" 
        :alt="currentHero.alt"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-black bg-opacity-25"></div>
      <div class="absolute inset-0 flex items-center justify-center p-4">
        <div class="text-center text-white max-w-3xl">
          <h1 class="text-3xl md:text-5xl font-medium uppercase tracking-wider mb-4">
            {{ currentHero.title }}
          </h1>
          <p class="text-lg md:text-xl mb-8 max-w-xl mx-auto">
            {{ currentHero.description }}
          </p>
          <NuxtLink 
            :to="currentHero.buttonLink" 
            class="inline-block bg-white text-lowtide-black px-8 py-3 text-sm uppercase tracking-wider hover:bg-lowtide-tan transition duration-300"
          >
            {{ currentHero.buttonText }}
          </NuxtLink>
        </div>
      </div>
    </div>
    
    <!-- Hero navigation dots -->
    <div class="absolute bottom-8 left-0 right-0 flex justify-center space-x-2">
      <button 
        v-for="(hero, index) in heroes"
        :key="index"
        @click="setCurrentHero(index)"
        class="w-3 h-3 rounded-full focus:outline-none transition-colors duration-300"
        :class="currentIndex === index ? 'bg-white' : 'bg-white bg-opacity-50 hover:bg-opacity-75'"
        :aria-label="`Go to slide ${index + 1}`"
      ></button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';

const props = defineProps({
  heroes: {
    type: Array,
    default: () => [
      {
        image: 'https://images.pexels.com/photos/1252812/pexels-photo-1252812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: 'Handcrafted Leather Goods',
        title: 'Handcrafted Leather Goods',
        description: 'Timeless designs made to last a lifetime',
        buttonText: 'Shop Now',
        buttonLink: '/collections/all'
      },
      {
        image: 'https://images.pexels.com/photos/4049544/pexels-photo-4049544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: 'New Collection',
        title: 'Spring Collection',
        description: 'Discover our latest designs for the season',
        buttonText: 'Explore',
        buttonLink: '/collections/new-arrivals'
      },
      {
        image: 'https://images.pexels.com/photos/5625088/pexels-photo-5625088.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: 'Craftsmanship',
        title: 'Made by Hand',
        description: 'Each piece is carefully crafted in our workshop',
        buttonText: 'Our Story',
        buttonLink: '/pages/about'
      }
    ]
  },
  autoplay: {
    type: Boolean,
    default: true
  },
  interval: {
    type: Number,
    default: 5000
  }
});

const currentIndex = ref(0);
const timer = ref(null);

const currentHero = computed(() => {
  return props.heroes[currentIndex.value];
});

function setCurrentHero(index) {
  currentIndex.value = index;
  resetTimer();
}

function nextHero() {
  currentIndex.value = (currentIndex.value + 1) % props.heroes.length;
}

function resetTimer() {
  if (timer.value) {
    clearInterval(timer.value);
  }
  
  if (props.autoplay) {
    timer.value = setInterval(nextHero, props.interval);
  }
}

onMounted(() => {
  resetTimer();
});

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value);
  }
});
</script>