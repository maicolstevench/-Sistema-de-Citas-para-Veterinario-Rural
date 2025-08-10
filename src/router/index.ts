import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import LoginView from '@/views/LoginView.vue';
import CitasView from '@/modules/citas/views/CitasView.vue';
import AnimalesView from '@/modules/animales/views/AnimalesView.vue';
import VeterinariosView from '@/modules/veterinarios/views/VeterinariosView.vue';

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/citas', name: 'Citas', component: CitasView },
  { path: '/animales', name: 'Animales', component: AnimalesView },
  { path: '/veterinarios', name: 'Veterinarios', component: VeterinariosView },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
