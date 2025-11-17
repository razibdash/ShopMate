import { createRouter, createWebHistory } from "vue-router";
import Login from "../components/auth/Login.vue";
import SignUp from "../components/auth/SignUp.vue";
import HomePage from "../components/HomePage.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomePage, // Default route
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/signup",
    name: "SignUp",
    component: SignUp,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
