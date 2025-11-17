<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navbar -->
    <nav class="bg-white shadow-md">
      <div class="container mx-auto px-6 py-4 flex justify-between items-center">
        <div class="text-2xl font-bold text-blue-600">ShopMate</div>
        <ul class="hidden md:flex space-x-6">
          <li><a href="#" class="hover:text-blue-600">Home</a></li>
          <li><a href="#" class="hover:text-blue-600">Shop</a></li>
          <li><a href="#" class="hover:text-blue-600">About</a></li>
          <li><a href="#" class="hover:text-blue-600">Contact</a></li>
        </ul>
        <div class="flex items-center space-x-4">
          <router-link to="/login" class="text-blue-500 hover:underline">Login</router-link>
          <div class="md:hidden">
            <!-- Mobile menu button -->
            <button @click="mobileMenuOpen = !mobileMenuOpen">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-white shadow-md">
        <ul class="flex flex-col space-y-2 p-4">
          <li><a href="#" class="hover:text-blue-600">Home</a></li>
          <li><a href="#" class="hover:text-blue-600">Shop</a></li>
          <li><a href="#" class="hover:text-blue-600">About</a></li>
          <li>  <router-link to="/login" class="text-blue-500 hover:underline">Login</router-link></li>
        </ul>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gray-100 flex-1">
      <div class="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
        <div class="md:w-1/2">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">Discover Amazing Products</h1>
          <p class="mb-6 text-gray-700">Shop the latest trends and find exclusive deals on top-quality products.</p>
          <button class="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">Shop Now</button>
        </div>
        <div class="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img src="https://via.placeholder.com/400x300" alt="Hero Image" class="rounded-lg shadow-lg">
        </div>
      </div>
    </section>

    <!-- Product Section -->
    <section class="container mx-auto px-6 py-16">
      <h2 class="text-3xl font-bold mb-8 text-center">Featured Products</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div v-for="product in products" :key="product.id" class="bg-white shadow-md rounded-lg p-4 flex flex-col">
          <img :src="product.image" :alt="product.name" class="h-48 w-full object-cover rounded-md mb-4">
          <h3 class="font-semibold text-lg mb-2">{{ product.name }}</h3>
          <p class="text-gray-700 mb-2">${{ product.price }}</p>
          <button class="mt-auto bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">Add to Cart</button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-8 mt-auto">
      <div class="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; 2025 ShopMate. All rights reserved.</p>
        <div class="flex space-x-4 mt-4 md:mt-0">
          <a href="#" class="hover:text-blue-400">Facebook</a>
          <a href="#" class="hover:text-blue-400">Twitter</a>
          <a href="#" class="hover:text-blue-400">Instagram</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const mobileMenuOpen = ref(false);

const products = ref([
  { id: 1, name: "Product 1", price: 49.99, image: "https://via.placeholder.com/300x200" },
  { id: 2, name: "Product 2", price: 29.99, image: "https://via.placeholder.com/300x200" },
  { id: 3, name: "Product 3", price: 19.99, image: "https://via.placeholder.com/300x200" },
  { id: 4, name: "Product 4", price: 99.99, image: "https://via.placeholder.com/300x200" },
  { id: 5, name: "Product 5", price: 59.99, image: "https://via.placeholder.com/300x200" },
  { id: 6, name: "Product 6", price: 39.99, image: "https://via.placeholder.com/300x200" },
  { id: 7, name: "Product 7", price: 89.99, image: "https://via.placeholder.com/300x200" },
  { id: 8, name: "Product 8", price: 24.99, image: "https://via.placeholder.com/300x200" },
]);
</script>

<style scoped>
/* Optional: smooth hover transition */
button {
  transition: all 0.2s;
}
</style>
