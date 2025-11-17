import { createRouter, createWebHistory } from "vue-router";
import Login from "../components/auth/Login.vue";
import SignUp from "../components/auth/SignUp.vue";
import HomePage from "../components/HomePage.vue";
import ShopPage from "../pages/ShopPage.vue";
import AboutPage from "../pages/AboutPage.vue";
import ContactPage from "../pages/ContactPage.vue";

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
  { path: "/shop", name: "Shop", component: ShopPage },
  { path: "/about", name: "About", component: AboutPage },
  { path: "/contact", name: "Contact", component: ContactPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
