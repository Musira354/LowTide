<template>
  <div class="group relative">
    <div class="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-sm bg-gray-200 group-hover:opacity-75">
      <NuxtLink :to="`/products/${product.id}`">
        <div class="relative h-64 overflow-hidden">
          <img 
            :src="currentImage" 
            :alt="product.name"
            class="h-full w-full object-cover object-center transition-opacity duration-500"
          />
        </div>
      </NuxtLink>
    </div>
    <div class="mt-4 flex justify-between">
      <div>
        <h3 class="text-sm text-lowtide-black">
          <NuxtLink :to="`/products/${product.id}`">
            {{ product.name }}
          </NuxtLink>
        </h3>
      </div>
      <p class="text-sm font-medium text-lowtide-black">${{ product.price.toFixed(2) }}</p>
    </div>
    <div 
      class="absolute inset-x-0 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-lowtide-black bg-opacity-80 p-4"
      @mouseenter="pauseImageSwitch"
      @mouseleave="resumeImageSwitch"
    >
      <button 
        @click="addToCart"
        class="w-full py-2 text-white text-sm uppercase tracking-wider hover:bg-lowtide-brown transition-colors duration-300"
      >
        Add to Cart
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useCartStore } from '~/stores/cart';

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const cartStore = useCartStore();
const currentImageIndex = ref(0);
const currentImage = ref(props.product.images[0]);
const imageInterval = ref(null);
const isPaused = ref(false);

function switchImage() {
  if (isPaused.value || props.product.images.length <= 1) return;
  
  currentImageIndex.value = (currentImageIndex.value + 1) % props.product.images.length;
  currentImage.value = props.product.images[currentImageIndex.value];
}

function startImageSwitch() {
  if (props.product.images.length > 1) {
    imageInterval.value = setInterval(switchImage, 3000);
  }
}

function pauseImageSwitch() {
  isPaused.value = true;
}

function resumeImageSwitch() {
  isPaused.value = false;
}

function addToCart() {
  cartStore.addItem({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.images[0],
    variant: props.product.variants ? props.product.variants[0] : null,
    quantity: 1
  });
}

onMounted(() => {
  startImageSwitch();
});

onUnmounted(() => {
  if (imageInterval.value) {
    clearInterval(imageInterval.value);
  }
});

watch(() => props.product, (newProduct) => {
  currentImageIndex.value = 0;
  currentImage.value = newProduct.images[0];
  
  if (imageInterval.value) {
    clearInterval(imageInterval.value);
  }
  
  startImageSwitch();
}, { deep: true });
</script>