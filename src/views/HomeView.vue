<template>
  <div class="page">
    <header class="header">
      <h1>Agenda Veterinaria</h1>
      <BaseButton variant="primary" @click="goLogin">Iniciar sesión</BaseButton>
    </header>

    <main class="main">
      <!-- Navegación -->
      <nav class="nav-modules">
        <router-link to="/citas" class="module">📅 Citas</router-link>
        <router-link to="/animales" class="module">🐄 Animales</router-link>
        <router-link to="/veterinarios" class="module">👨‍⚕️ Veterinarios</router-link>
      </nav>

      <!-- Panel principal -->
      <section class="hero">
        <p>administra citas, animales y veterinarios desde aquí.</p>
      </section>

      <!-- Lista de próximas citas -->
      <section class="appointments">
        <h2>Próximas citas</h2>
        <div v-if="citas.length === 0" class="no-appointments">
          No hay citas agendadas.
        </div>
        <div v-else class="appointments-list">
          <div v-for="(cita, index) in citas" :key="index" class="appointment-card">
            <div class="appointment-header">
              <span class="pet-type" :class="cita.tipo || 'otro'">
                <i :class="getPetIcon(cita.tipo)"></i>
              </span>
              <div class="appointment-info">
                <h3>{{ cita.animal }}</h3>
                <p class="client-name">{{ cita.cliente }}</p>
              </div>
              <div class="appointment-time">
                <span class="date">{{ formatearFecha(cita.fecha) }}</span>
                <span class="time">{{ cita.hora }}</span>
              </div>
            </div>
            <div class="appointment-details">
              <p><i class="fas fa-user-md"></i> {{ cita.veterinario }}</p>
              <p class="motivo" :title="cita.motivo">{{ acortarTexto(cita.motivo, 50) }}</p>
            </div>
            <div class="appointment-actions">
              <button @click="verDetalles(cita)" class="btn-icon" title="Ver detalles">
                <i class="fas fa-eye"></i>
              </button>
              <button @click="confirmarCancelar(index)" class="btn-icon danger" title="Cancelar cita">
                <i class="fas fa-times"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Modal de detalles -->
      <div v-if="mostrarModal" class="modal-overlay" @click.self="cerrarModal">
        <div class="modal-container">
          <div class="modal-header">
            <h3>
              <i class="fas fa-calendar-check"></i> 
              Detalles de la Cita
            </h3>
            <button @click="cerrarModal" class="btn-close" title="Cerrar">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <div class="detail-row">
              <div class="detail-label"><i class="fas fa-user"></i> Cliente:</div>
              <div class="detail-value">{{ citaSeleccionada?.cliente }}</div>
            </div>
            <div class="detail-row">
              <div class="detail-label"><i class="fas fa-paw"></i> Animal:</div>
              <div class="detail-value">{{ citaSeleccionada?.animal }}</div>
            </div>
            <div class="detail-row">
              <div class="detail-label"><i class="fas fa-paw"></i> Tipo:</div>
              <div class="detail-value">{{ formatearTipo(citaSeleccionada?.tipo) }}</div>
            </div>
            <div class="detail-row">
              <div class="detail-label"><i class="fas fa-user-md"></i> Veterinario:</div>
              <div class="detail-value">{{ citaSeleccionada?.veterinario }}</div>
            </div>
            <div class="detail-row">
              <div class="detail-label"><i class="far fa-calendar"></i> Fecha:</div>
              <div class="detail-value">{{ formatearFecha(citaSeleccionada?.fecha) }}</div>
            </div>
            <div class="detail-row">
              <div class="detail-label"><i class="far fa-clock"></i> Hora:</div>
              <div class="detail-value">{{ citaSeleccionada?.hora }}</div>
            </div>
            <div class="detail-row full-width">
              <div class="detail-label"><i class="fas fa-comment-medical"></i> Motivo:</div>
              <div class="detail-value motivo-detalle">{{ citaSeleccionada?.motivo }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal de confirmación -->
      <div v-if="mostrarConfirmacion" class="modal-overlay">
        <div class="modal-container confirm-modal">
          <div class="modal-header">
            <h3><i class="fas fa-exclamation-triangle"></i> Confirmar</h3>
          </div>
          <div class="modal-body">
            <p>¿Está seguro de que desea cancelar la cita de <strong>{{ citaACancelar?.animal }}</strong> para el día <strong>{{ formatearFecha(citaACancelar?.fecha) }}</strong> a las <strong>{{ citaACancelar?.hora }}</strong>?</p>
          </div>
          <div class="modal-footer">
            <button @click="mostrarConfirmacion = false" class="btn-secondary">No, mantener</button>
            <button @click="cancelarCita" class="btn-danger">Sí, cancelar cita</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import BaseButton from '@/components/BaseButton.vue';

const router = useRouter();

// Datos reactivos
const citas = ref(JSON.parse(localStorage.getItem('citas') || '[]'));
const mostrarModal = ref(false);
const mostrarConfirmacion = ref(false);
const citaSeleccionada = ref(null);
const citaACancelar = ref(null);

// Métodos
const verDetalles = (cita) => {
  citaSeleccionada.value = cita;
  mostrarModal.value = true;
};

const cerrarModal = () => {
  mostrarModal.value = false;
  citaSeleccionada.value = null;
};

const confirmarCancelar = (cita) => {
  citaACancelar.value = cita;
  mostrarConfirmacion.value = true;
};

const cancelarCita = () => {
  citas.value = citas.value.filter(c => 
    !(c.fecha === citaACancelar.value.fecha && 
      c.hora === citaACancelar.value.hora && 
      c.animal === citaACancelar.value.animal)
  );
  localStorage.setItem('citas', JSON.stringify(citas.value));
  mostrarConfirmacion.value = false;
  citaACancelar.value = null;
};

const formatearFecha = (fecha) => {
  if (!fecha) return '';
  const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(fecha).toLocaleDateString('es-ES', opciones);
};

const formatearTipo = (tipo) => {
  const tipos = {
    perro: 'Perro',
    gato: 'Gato',
    vaca: 'Vaca',
    caballo: 'Caballo',
    cerdo: 'Cerdo',
    oveja: 'Oveja',
    cabra: 'Cabra',
    pollo: 'Pollo',
    pato: 'Pato',
    otro: 'Otro'
  };
  return tipos[tipo] || 'No especificado';
};

const getPetIcon = (tipo) => {
  const iconos = {
    perro: 'fas fa-dog',
    gato: 'fas fa-cat',
    vaca: 'fas fa-cow',
    caballo: 'fas fa-horse',
    cerdo: 'fas fa-piggy-bank',
    oveja: 'fas fa-sheep',
    cabra: 'fas fa-goat',
    pollo: 'fas fa-kiwi-bird',
    pato: 'fas fa-duck',
    otro: 'fas fa-paw'
  };
  return iconos[tipo] || 'fas fa-paw';
};

const acortarTexto = (texto, longitud) => {
  if (!texto) return '';
  return texto.length > longitud 
    ? texto.substring(0, longitud) + '...' 
    : texto;
};

function goLogin() {
  router.push('/login');
}

// Cargar citas al montar el componente
onMounted(() => {
  const citasGuardadas = localStorage.getItem('citas');
  if (citasGuardadas) {
    citas.value = JSON.parse(citasGuardadas);
  }
});
</script>

<style scoped>
/* Estilos generales */
.page { 
  padding: 20px; 
  max-width: 1000px; 
  margin: 0 auto; 
}

.header { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  gap: 10px; 
  margin-bottom: 20px;
}

.nav-modules { 
  display: flex; 
  gap: 12px; 
  margin: 18px 0; 
}

.module {
  display: inline-block;
  padding: 12px 16px;
  background: #fff;
  border-radius: 8px;
  text-decoration: none;
  color: #111;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  transition: all 0.2s ease;
}

.module:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.hero { 
  margin: 22px 0; 
  padding: 20px; 
  background: #fff; 
  border-radius: 10px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

/* Estilos de citas */
.appointments { 
  margin-top: 24px; 
  background: #fff; 
  padding: 20px; 
  border-radius: 10px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.appointments h2 {
  margin: 0 0 16px 0;
  color: #2c3e50;
}

.no-appointments {
  text-align: center;
  padding: 20px;
  color: #7f8c8d;
}

.appointments-list {
  display: grid;
  gap: 12px;
}

.appointment-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  border-left: 4px solid #4a6fa5;
  transition: all 0.2s ease;
}

.appointment-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.appointment-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.pet-type {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

/* Colores para tipos de animales */
.pet-type.perro { background-color: #e3f2fd; color: #1976d2; }
.pet-type.gato { background-color: #f3e5f5; color: #8e24aa; }
.pet-type.vaca { background-color: #e8f5e9; color: #2e7d32; }
.pet-type.caballo { background-color: #fff3e0; color: #e65100; }
.pet-type.cerdo { background-color: #fce4ec; color: #c2185b; }
.pet-type.oveja { background-color: #f3e5f5; color: #6a1b9a; }
.pet-type.cabra { background-color: #f5f5f5; color: #424242; }
.pet-type.pollo { background-color: #fff9c4; color: #f9a825; }
.pet-type.pato { background-color: #e3f2fd; color: #1565c0; }
.pet-type.otro { background-color: #f5f5f5; color: #757575; }

.appointment-info {
  flex: 1;
}

.appointment-info h3 {
  margin: 0;
  font-size: 1.1rem;
  color: #2c3e50;
}

.client-name {
  margin: 0;
  font-size: 0.9rem;
  color: #7f8c8d;
}

.appointment-time {
  text-align: right;
}

.date {
  display: block;
  font-weight: 600;
  color: #2c3e50;
}

.time {
  font-size: 0.9rem;
  color: #7f8c8d;
}

.appointment-details {
  margin: 12px 0;
  padding: 12px 0;
  border-top: 1px dashed #ecf0f1;
  border-bottom:
  }
  </style>
