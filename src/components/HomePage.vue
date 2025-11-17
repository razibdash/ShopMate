<template>
  <div class="flex flex-col min-h-screen">
    <navbar />

    <!-- Hero Section -->
    <section class="bg-gray-100 flex-1">
      <div class="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
        <div class="md:w-1/2">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">Discover Amazing Products</h1>
          <p class="mb-6 text-gray-700">Shop the latest trends and find exclusive deals on top-quality products.</p>
          <router-link to="/shop" class="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">Shop Now</router-link>
        </div>
        <div class="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img src="https://via.placeholder.com/400x300" alt="Hero Image" class="rounded-lg shadow-lg">
        </div>
      </div>
    </section>

    <!-- Featured Products -->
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

    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';
import { ref } from 'vue';

const products = ref([
  { id: 1, name: "Product 1", price: 49.99, image: "https://via.placeholder.com/300x200" },
  { id: 2, name: "Product 2", price: 29.99, image: "https://via.placeholder.com/300x200" },
  { id: 3, name: "Product 3", price: 19.99, image: "https://via.placeholder.com/300x200" },
  { id: 4, name: "Product 4", price: 99.99, image: "https://via.placeholder.com/300x200" },
]);
</script>
