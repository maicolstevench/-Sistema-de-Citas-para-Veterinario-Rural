<template>
  <div class="login-page">
    <div class="card">
      <h2>Iniciar sesión</h2>

      <label>Usuario</label>
      <BaseInput v-model="username" placeholder="nombre de usuario" />

      <label>Contraseña</label>
      <BaseInput type="password" v-model="password" placeholder="contraseña" />

      <div class="actions">
        <BaseButton @click="handleLogin">Entrar</BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth';
import BaseInput from '@/components/BaseInput.vue';
import BaseButton from '@/components/BaseButton.vue';

const username = ref('');
const password = ref('');
const router = useRouter();
const auth = useAuthStore();

function handleLogin() {
  if (!username.value || !password.value) {
    alert('Completa ambos campos');
    return;
  }
  // Simulación
  auth.login(username.value);
  router.push('/citas');
}
</script>

<style scoped>
.login-page { display:flex; align-items:center; justify-content:center; min-height:80vh; }
.card { width:320px; padding:20px; background:#fff; border-radius:10px; box-shadow:0 4px 14px rgba(0,0,0,0.06); }
label { display:block; margin-top:12px; margin-bottom:6px; font-size:13px; color:#374151; }
.actions { margin-top:16px; display:flex; justify-content:flex-end; }
</style>
