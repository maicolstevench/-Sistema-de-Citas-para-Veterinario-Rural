<template>
  <div class="app">
    <h1>Sistema de Citas Veterinarias</h1>

    <!-- Filtro por veterinario -->
    <div class="form-section">
      <label>Filtrar por veterinario:</label>
      <select v-model="veterinarioFiltro">
        <option value="">Todos</option>
        <option v-for="(vet, index) in veterinarios" :key="index" :value="vet">
          {{ vet }}
        </option>
      </select>
    </div>

    <!-- Formulario de Cita -->
    <div class="form-section">
      <h2><i class="fas fa-calendar-plus"></i> Nueva Cita</h2>
      <form @submit.prevent="guardarCita">
        <!-- ... TU FORMULARIO ORIGINAL ... -->
      </form>
    </div>

    <!-- Lista de Citas -->
    <div class="citas">
      <h2><i class="fas fa-list"></i> Citas Programadas</h2>
      <div v-if="citasFiltradas.length === 0" class="sin-citas">
        <p>No hay citas para mostrar</p>
      </div>
      <div v-else>
        <div
          v-for="(cita, index) in citasFiltradas"
          :key="index"
          class="tarjeta-cita"
          :class="cita.tipo"
        >
          <!-- ... TU TARJETA ORIGINAL ... -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from "vue";

export default {
  setup() {
    const nuevaCita = ref({
      dueño: "",
      animal: "",
      tipo: "vaca",
      veterinario: "",
      fecha: "",
      hora: "",
      motivo: "",
    });

    const citas = ref(JSON.parse(localStorage.getItem("citas")) || []);
    const indiceEdicion = ref(null);
    const modoEdicion = ref(false);

    const veterinarios = ref([
      "Dra. Ana García",
      "Dr. Carlos Méndez",
      "Dr. Luis Ramírez",
      "Dra. Sofía Vargas",
    ]);

    // Nuevo: filtro por veterinario
    const veterinarioFiltro = ref("");

    const citasFiltradas = computed(() => {
      let filtradas = citas.value;
      if (veterinarioFiltro.value) {
        filtradas = filtradas.filter(
          (cita) => cita.veterinario === veterinarioFiltro.value
        );
      }
      return [...filtradas].sort(
        (a, b) =>
          new Date(a.fecha + "T" + a.hora) -
          new Date(b.fecha + "T" + b.hora)
      );
    });

    function guardarCita() {
      if (modoEdicion.value) {
        citas.value[indiceEdicion.value] = { ...nuevaCita.value };
      } else {
        citas.value.push({ ...nuevaCita.value });
      }
      guardarEnLocalStorage();
      resetearFormulario();
    }

    function editarCita(index) {
      const cita = citas.value[index];
      nuevaCita.value = { ...cita };
      indiceEdicion.value = index;
      modoEdicion.value = true;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function confirmarEliminar(index) {
      if (confirm("¿Está seguro de eliminar esta cita?")) {
        eliminarCita(index);
      }
    }

    function eliminarCita(index) {
      citas.value.splice(index, 1);
      guardarEnLocalStorage();
    }

    function cancelarEdicion() {
      resetearFormulario();
    }

    function resetearFormulario() {
      nuevaCita.value = {
        dueño: "",
        animal: "",
        tipo: "vaca",
        veterinario: "",
        fecha: "",
        hora: "",
        motivo: "",
      };
      indiceEdicion.value = null;
      modoEdicion.value = false;
    }

    function guardarEnLocalStorage() {
      localStorage.setItem("citas", JSON.stringify(citas.value));
    }

    function formatearFecha(fecha) {
      const opciones = { year: "numeric", month: "long", day: "numeric" };
      return new Date(fecha).toLocaleDateString("es-ES", opciones);
    }

    function obtenerIconoAnimal(tipo) {
      const iconos = {
        vaca: "fas fa-cow",
        caballo: "fas fa-horse",
        cerdo: "fas fa-piggy-bank",
        oveja: "fas fa-sheep",
        cabra: "fas fa-kiwi-bird",
        pollo: "fas fa-kiwi-bird",
        pato: "fas fa-kiwi-bird",
        perro: "fas fa-dog",
        gato: "fas fa-cat",
        otro: "fas fa-paw",
      };
      return iconos[tipo] || "fas fa-paw";
    }

    return {
      nuevaCita,
      citas,
      veterinarios,
      veterinarioFiltro, // <-- agregado
      citasFiltradas,
      modoEdicion,
      guardarCita,
      editarCita,
      eliminarCita,
      confirmarEliminar,
      cancelarEdicion,
      formatearFecha,
      obtenerIconoAnimal,
    };
  },
};
</script>

