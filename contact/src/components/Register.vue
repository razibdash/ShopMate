<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
      <h2 class="text-2xl font-bold text-center mb-4">Register</h2>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">Name</label>
          <input
            v-model="name"
            type="text"
            required
            class="w-full border rounded-lg px-3 py-2"
            placeholder="Full name"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full border rounded-lg px-3 py-2"
            placeholder="Enter email"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Password</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full border rounded-lg px-3 py-2"
            placeholder="Create password"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
        >
          Register
        </button>
      </form>

      <p class="text-center mt-4 text-sm">
        Already have an account?
        <router-link to="/login" class="text-blue-600 font-medium">
          Login
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const name = ref("");
const email = ref("");
const password = ref("");

const handleRegister = () => {
  console.log("Register payload:", {
    name: name.value,
    email: email.value,
    password: password.value,
  });

  // TODO: API call here
  // await axios.post('/api/register', {...})
};
</script>
