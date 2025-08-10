<template>
  <div class="app">
    <h1>Sistema de Citas Veterinarias</h1>
    
    <!-- Formulario de Cita -->
    <div class="form-section">
      <h2><i class="fas fa-calendar-plus"></i> Nueva Cita</h2>
      <form @submit.prevent="guardarCita">
        <div class="form-group">
          <label>Nombre del Dueño:</label>
          <input v-model="nuevaCita.dueño" required>
        </div>
        
        <div class="form-group">
          <label>Nombre del Animal:</label>
          <input v-model="nuevaCita.animal" required>
        </div>
        
        <div class="form-group">
          <label>Tipo de Animal:</label>
          <select v-model="nuevaCita.tipo" required>
            <option value="vaca">Vaca</option>
            <option value="caballo">Caballo</option>
            <option value="cerdo">Cerdo</option>
            <option value="oveja">Oveja</option>
            <option value="cabra">Cabra</option>
            <option value="pollo">Pollo</option>
            <option value="pato">Pato</option>
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
            <option value="otro">Otro</option>
          </select>
        </div>

        <div class="form-group">
          <label>Veterinario:</label>
          <select v-model="nuevaCita.veterinario" required>
            <option value="">Seleccione un veterinario</option>
            <option v-for="(vet, index) in veterinarios" :key="index" :value="vet">
              {{ vet }}
            </option>
          </select>
        </div>
        
        <div class="form-row">
          <div class="form-group half">
            <label>Fecha:</label>
            <input type="date" v-model="nuevaCita.fecha" required>
          </div>
          
          <div class="form-group half">
            <label>Hora:</label>
            <input type="time" v-model="nuevaCita.hora" required>
          </div>
        </div>
        
        <div class="form-group">
          <label>Motivo de la Consulta:</label>
          <textarea v-model="nuevaCita.motivo" required></textarea>
        </div>
        
        <button type="submit" class="btn-guardar">
          <i class="fas fa-save"></i> {{ modoEdicion ? 'Actualizar Cita' : 'Guardar Cita' }}
        </button>
        <button v-if="modoEdicion" type="button" @click="cancelarEdicion" class="btn-cancelar">
          <i class="fas fa-times"></i> Cancelar
        </button>
      </form>
    </div>
    
    <!-- Lista de Citas -->
    <div class="citas">
      <h2><i class="fas fa-list"></i> Citas Programadas</h2>
      <div v-if="citas.length === 0" class="sin-citas">
        <p>No hay citas programadas</p>
      </div>
      <div v-else>
        <div v-for="(cita, index) in citasFiltradas" :key="index" class="tarjeta-cita" :class="cita.tipo">
          <div class="tarjeta-cabecera">
            <span class="tipo-animal">
              <i :class="obtenerIconoAnimal(cita.tipo)"></i>
            </span>
            <div class="info-animal">
              <h3>{{ cita.animal }}</h3>
              <p class="nombre-dueño">{{ cita.dueño }}</p>
            </div>
            <div class="fecha-hora">
              <span class="fecha">{{ formatearFecha(cita.fecha) }}</span>
              <span class="hora">{{ cita.hora }}</span>
            </div>
          </div>
          <div class="tarjeta-detalles">
            <p><i class="fas fa-user-md"></i> {{ cita.veterinario }}</p>
            <p class="motivo">{{ cita.motivo }}</p>
          </div>
          <div class="acciones">
            <button @click="editarCita(index)" class="btn-editar" title="Editar">
              <i class="fas fa-edit"></i>
            </button>
            <button @click="confirmarEliminar(index)" class="btn-eliminar" title="Eliminar">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  setup() {
    const nuevaCita = ref({
      dueño: '',
      animal: '',
      tipo: 'vaca',
      veterinario: '',
      fecha: '',
      hora: '',
      motivo: ''
    })

    const citas = ref(JSON.parse(localStorage.getItem('citas')) || [])
    const indiceEdicion = ref(null)
    const modoEdicion = ref(false)

    const veterinarios = ref([
      'Dra. Ana García',
      'Dr. Carlos Méndez',
      'Dr. Luis Ramírez',
      'Dra. Sofía Vargas'
    ])

    const citasFiltradas = computed(() => {
      return [...citas.value].sort((a, b) => {
        return new Date(a.fecha + 'T' + a.hora) - new Date(b.fecha + 'T' + b.hora)
      })
    })

    function guardarCita() {
      if (modoEdicion.value) {
        citas.value[indiceEdicion.value] = { ...nuevaCita.value }
      } else {
        citas.value.push({ ...nuevaCita.value })
      }
      guardarEnLocalStorage()
      resetearFormulario()
    }

    function editarCita(index) {
      const cita = citas.value[index]
      nuevaCita.value = { ...cita }
      indiceEdicion.value = index
      modoEdicion.value = true
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    function confirmarEliminar(index) {
      if (confirm('¿Está seguro de eliminar esta cita?')) {
        eliminarCita(index)
      }
    }

    function eliminarCita(index) {
      citas.value.splice(index, 1)
      guardarEnLocalStorage()
    }

    function cancelarEdicion() {
      resetearFormulario()
    }

    function resetearFormulario() {
      nuevaCita.value = {
        dueño: '',
        animal: '',
        tipo: 'vaca',
        veterinario: '',
        fecha: '',
        hora: '',
        motivo: ''
      }
      indiceEdicion.value = null
      modoEdicion.value = false
    }

    function guardarEnLocalStorage() {
      localStorage.setItem('citas', JSON.stringify(citas.value))
    }

    function formatearFecha(fecha) {
      const opciones = { year: 'numeric', month: 'long', day: 'numeric' }
      return new Date(fecha).toLocaleDateString('es-ES', opciones)
    }

    function obtenerIconoAnimal(tipo) {
      const iconos = {
        vaca: 'fas fa-cow',
        caballo: 'fas fa-horse',
        cerdo: 'fas fa-piggy-bank',
        oveja: 'fas fa-sheep',
        cabra: 'fas fa-kiwi-bird',
        pollo: 'fas fa-kiwi-bird',
        pato: 'fas fa-kiwi-bird',
        perro: 'fas fa-dog',
        gato: 'fas fa-cat',
        otro: 'fas fa-paw'
      }
      return iconos[tipo] || 'fas fa-paw'
    }

    return {
      nuevaCita,
      citas,
      veterinarios,
      citasFiltradas,
      modoEdicion,
      guardarCita,
      editarCita,
      eliminarCita,
      confirmarEliminar,
      cancelarEdicion,
      formatearFecha,
      obtenerIconoAnimal
    }
  }
}
</script>

<style>
/* Estilos base */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  background-color: #f5f7fa;
  color: #333;
}

h1 {
  color: #2c3e50;
  text-align: center;
  margin: 20px 0 30px;
  font-size: 2.2em;
}

h2 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 1.5em;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Formulario */
.form-section {
  background: white;
  padding: 25px;
  border-radius: 10px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 20px;
}

.form-row {
  display: flex;
  gap: 15px;
}

.half {
  flex: 1;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #2c3e50;
}

input, select, textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

textarea {
  min-height: 100px;
  resize: vertical;
}

/* Botones */
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-guardar {
  background-color: #27ae60;
  color: white;
}

.btn-guardar:hover {
  background-color: #219653;
  transform: translateY(-2px);
}

.btn-cancelar {
  background-color: #95a5a6;
  color: white;
  margin-left: 10px;
}

.btn-cancelar:hover {
  background-color: #7f8c8d;
  transform: translateY(-2px);
}

/* Lista de citas */
.citas {
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.sin-citas {
  text-align: center;
  padding: 30px;
  color: #7f8c8d;
}

/* Tarjeta de cita */
.tarjeta-cita {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  border-left: 5px solid #3498db;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.tarjeta-cita:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.tarjeta-cabecera {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.tipo-animal {
  width: 50px;
  height: 50px;
  background: #f1f9ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-size: 24px;
  color: #3498db;
}

.info-animal {
  flex: 1;
}

.info-animal h3 {
  margin: 0 0 5px 0;
  color: #2c3e50;
}

.nombre-dueño {
  margin: 0;
  color: #7f8c8d;
  font-size: 0.9em;
}

.fecha-hora {
  text-align: right;
}

.fecha {
  display: block;
  font-weight: 600;
  color: #2c3e50;
}

.hora {
  color: #7f8c8d;
  font-size: 0.9em;
}

.tarjeta-detalles {
  margin: 15px 0;
  padding: 15px 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

.motivo {
  margin: 10px 0 0 0;
  color: #555;
  line-height: 1.5;
}

.acciones {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn-editar, .btn-eliminar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  padding: 0;
}

.btn-editar {
  background-color: #f39c12;
  color: white;
}

.btn-eliminar {
  background-color: #e74c3c;
  color: white;
}

.btn-editar:hover, .btn-eliminar:hover {
  transform: scale(1.1);
}

/* Colores por tipo de animal */
.vaca { border-left-color: #8e44ad; }
.vaca .tipo-animal { background: #f3e5f5; color: #8e44ad; }

.caballo { border-left-color: #e67e22; }
.caballo .tipo-animal { background: #fdf2e9; color: #e67e22; }

.cerdo { border-left-color: #e74c3c; }
.cerdo .tipo-animal { background: #fdedec; color: #e74c3c; }

.oveja { border-left-color: #3498db; }
.oveja .tipo-animal { background: #ebf5fb; color: #3498db; }

.cabra { border-left-color: #1abc9c; }
.cabra .tipo-animal { background: #e8f8f5; color: #1abc9c; }

.pollo { border-left-color: #f1c40f; }
.pollo .tipo-animal { background: #fef9e7; color: #f1c40f; }

.pato { border-left-color: #3498db; }
.pato .tipo-animal { background: #eaf2f8; color: #3498db; }

.perro { border-left-color: #e67e22; }
.perro .tipo-animal { background: #fdf2e9; color: #e67e22; }

.gato { border-left-color: #7f8c8d; }
.gato .tipo-animal { background: #f2f4f4; color: #7f8c8d; }

.otro { border-left-color: #95a5a6; }
.otro .tipo-animal { background: #f4f6f6; color: #95a5a6; }

/* Responsive */
@media (max-width: 768px) {
  .form-row {
    flex-direction: column;
    gap: 0;
  }
  
  .tarjeta-cabecera {
    flex-direction: column;
    text-align: center;
  }
  
  .fecha-hora {
    margin-top: 10px;
    text-align: center;
  }
  
  .acciones {
    justify-content: center;
  }
}
</style>