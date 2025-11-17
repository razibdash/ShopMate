<template>
  <nav class="bg-white shadow-md">
    <!-- Container -->
    <div class="container mx-auto px-6 py-4 flex justify-between items-center">
      <!-- Logo -->
      <div class="text-2xl font-bold text-blue-600">ShopMate</div>

      <!-- Desktop Menu -->
      <ul class="hidden md:flex space-x-6">
        <li><router-link to="/" class="hover:text-blue-600">Home</router-link></li>
        <li><router-link to="/shop" class="hover:text-blue-600">Shop</router-link></li>
        <li><router-link to="/about" class="hover:text-blue-600">About</router-link></li>
        <li><router-link to="/contact" class="hover:text-blue-600">Contact</router-link></li>
        <li><router-link to="/login" class="text-blue-500 hover:underline">Login</router-link></li>
      </ul>

      <!-- Mobile Menu Button -->
      <div class="md:hidden flex items-center space-x-4">
        <router-link to="/login" class="text-blue-500 hover:underline">Login</router-link>
        <button @click="mobileMenuOpen = !mobileMenuOpen">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-white shadow-md">
      <div class="container mx-auto px-6 py-4">
        <ul class="flex flex-col space-y-2">
          <li><router-link to="/" class="hover:text-blue-600">Home</router-link></li>
          <li><router-link to="/shop" class="hover:text-blue-600">Shop</router-link></li>
          <li><router-link to="/about" class="hover:text-blue-600">About</router-link></li>
          <li><router-link to="/contact" class="hover:text-blue-600">Contact</router-link></li>
          <li><router-link to="/login" class="text-blue-500 hover:underline">Login</router-link></li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
const mobileMenuOpen = ref(false);
</script>
