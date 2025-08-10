import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<string | null>(null);

  function login(username: string) {
    // Simulación simple: guardamos el nombre
    user.value = username;
  }

  function logout() {
    user.value = null;
  }

  const isAuthenticated = computed(() => !!user.value);

  return { user, login, logout, isAuthenticated };
});
