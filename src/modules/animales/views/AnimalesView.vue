<template>
  <div class="cuidado-animales">
    <header class="page-header">
      <h1><i class="fas fa-heartbeat"></i> Cuidado de Mascotas</h1>
      <p>Información esencial para mantener a tus mascotas felices y saludables</p>
    </header>

    <div class="container">
      <!-- Navegación por secciones -->
      <nav class="categorias">
        <button 
          v-for="categoria in categorias" 
          :key="categoria.id"
          @click="seccionActual = categoria.id"
          :class="{ active: seccionActual === categoria.id }"
        >
          <i :class="categoria.icono"></i> {{ categoria.nombre }}
        </button>
      </nav>

      <!-- Sección de perros -->
      <section v-if="seccionActual === 'perros'" class="seccion-animal">
        <h2><i class="fas fa-dog"></i> Cuidados para Perros</h2>
        
        <div class="consejos-grid">
          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-bone"></i></div>
            <h3>Nutrición</h3>
            <ul>
              <li>Alimento balanceado según edad y tamaño</li>
              <li>Agua fresca disponible siempre</li>
              <li>Evitar chocolate, cebolla, uvas y otros alimentos tóxicos</li>
              <li>Horarios de comida regulares</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-walking"></i></div>
            <h3>Ejercicio</h3>
            <ul>
              <li>Paseos diarios (mínimo 30 minutos)</li>
              <li>Juegos interactivos</li>
              <li>Ejercicio mental con juguetes de inteligencia</li>
              <li>Socialización con otros perros</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-syringe"></i></div>
            <h3>Salud</h3>
            <ul>
              <li>Vacunación anual</li>
              <li>Desparasitación cada 3-6 meses</li>
              <li>Control de pulgas y garrapatas</li>
              <li>Revisión dental anual</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-home"></i></div>
            <h3>Cuidados en Casa</h3>
            <ul>
              <li>Cepillado regular del pelaje</li>
              <li>Baño cada 4-8 semanas</li>
              <li>Corte de uñas mensual</li>
              <li>Limpieza de oídos semanal</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Sección de gatos -->
      <section v-else-if="seccionActual === 'gatos'" class="seccion-animal">
        <h2><i class="fas fa-cat"></i> Cuidados para Gatos</h2>
        
        <div class="consejos-grid">
          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-fish"></i></div>
            <h3>Nutrición</h3>
            <ul>
              <li>Alimento específico para gatos</li>
              <li>Agua fresca en recipientes anchos</li>
              <li>Evitar leche de vaca y alimentos con cebolla o ajo</li>
              <li>Comida húmeda y seca balanceada</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-paw"></i></div>
            <h3>Entorno</h3>
            <ul>
              <li>Rascador para mantener sus uñas</li>
              <li>Arenero limpio diariamente</li>
              <li>Espacios elevados para trepar</li>
              <li>Juguetes interactivos</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-heartbeat"></i></div>
            <h3>Salud</h3>
            <ul>
              <li>Vacunación según calendario</li>
              <li>Esterilización recomendada</li>
              <li>Control de parásitos</li>
              <li>Chequeo anual con el veterinario</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-tooth"></i></div>
            <h3>Cuidados Especiales</h3>
            <ul>
              <li>Cepillado dental regular</li>
              <li>Cepillado de pelo frecuente</li>
              <li>Baños ocasionales (según necesidad)</li>
              <li>Corte de uñas periódico</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Sección de animales de granja -->
      <section v-else-if="seccionActual === 'granja'" class="seccion-animal">
        <h2><i class="fas fa-horse"></i> Cuidados para Animales de Granja</h2>
        
        <div class="consejos-grid">
          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-haykal"></i></div>
            <h3>Alimentación</h3>
            <ul>
              <li>Forraje de calidad</li>
              <li>Balanceado específico para cada especie</li>
              <li>Minerales y sales</li>
              <li>Agua limpia y abundante</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-home"></i></div>
            <h3>Alojamiento</h3>
            <ul>
              <li>Espacio suficiente según la especie</li>
              <li>Protección contra condiciones climáticas</li>
              <li>Pisos antideslizantes</li>
              <li>Ventilación adecuada</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-shield-virus"></i></div>
            <h3>Salud</h3>
            <ul>
              <li>Programa de vacunación</li>
              <li>Control de parásitos</li>
              <li>Cuarentena para animales nuevos</li>
              <li>Observación diaria de comportamiento</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-hand-holding-medical"></i></div>
            <h3>Bienestar</h3>
            <ul>
              <li>Espacio para ejercicio</li>
              <li>Interacción social con otros animales</li>
              <li>Manejo humano y sin estrés</li>
              <li>Enriquecimiento ambiental</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Sección de consejos generales -->
      <section v-else class="seccion-animal">
        <h2><i class="fas fa-heart"></i> Consejos Generales</h2>
        
        <div class="consejos-grid">
          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-notes-medical"></i></div>
            <h3>Primeros Auxilios</h3>
            <ul>
              <li>Botiquín de emergencia</li>
              <li>Números de emergencia veterinaria a mano</li>
              <li>Conocer signos de enfermedad</li>
              <li>No automedicar</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-calendar-check"></i></div>
            <h3>Visitas al Veterinario</h3>
            <ul>
              <li>Chequeo anual mínimo</li>
              <li>Vacunación al día</li>
              <li>Control de peso</li>
              <li>Exámenes preventivos</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-brain"></i></div>
            <h3>Estímulo Mental</h3>
            <ul>
              <li>Juguetes interactivos</li>
              <li>Ejercicios de olfato</li>
              <li>Nuevos aprendizajes</li>
              <li>Socialización controlada</li>
            </ul>
          </div>

          <div class="consejo-card">
            <div class="consejo-icono"><i class="fas fa-heart"></i></div>
            <h3>Amor y Atención</h3>
            <ul>
              <li>Tiempo de calidad juntos</li>
              <li>Reconocimiento de señales de estrés</li>
              <li>Respeto a su espacio</li>
              <li>Refuerzo positivo</li>
            </ul>
          </div>
        </div>
      </section>
    </div>

    <footer class="page-footer">
      <p>Para emergencias, llame a su veterinario de confianza o al número de emergencias local.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'CuidadoAnimales',
  data() {
    return {
      seccionActual: 'perros',
      categorias: [
        { id: 'perros', nombre: 'Perros', icono: 'fas fa-dog' },
        { id: 'gatos', nombre: 'Gatos', icono: 'fas fa-cat' },
        { id: 'granja', nombre: 'Granja', icono: 'fas fa-horse' },
        { id: 'general', nombre: 'Consejos', icono: 'fas fa-heart' }
      ]
    }
  }
}
</script>

<style scoped>
.cuidado-animales {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 20px;
  background: linear-gradient(135deg, #4a6fa5 0%, #2c3e50 100%);
  color: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.page-header h1 {
  margin: 0;
  font-size: 2.5rem;
}

.page-header p {
  margin: 10px 0 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.container {
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 20px;
  margin-bottom: 30px;
}

.categorias {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 30px;
}

.categorias button {
  background: #f8f9fa;
  border: 2px solid #e9ecef;
  border-radius: 50px;
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.categorias button:hover {
  background: #e9ecef;
  transform: translateY(-2px);
}

.categorias button.active {
  background: #4a6fa5;
  color: white;
  border-color: #4a6fa5;
}

.seccion-animal h2 {
  color: #2c3e50;
  margin-bottom: 25px;
  padding-bottom: 10px;
  border-bottom: 2px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.consejos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.consejo-card {
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #eee;
}

.consejo-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.consejo-icono {
  font-size: 2rem;
  color: #4a6fa5;
  margin-bottom: 15px;
}

.consejo-card h3 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 1.2rem;
}

.consejo-card ul {
  padding-left: 20px;
  margin: 0;
}

.consejo-card li {
  margin-bottom: 8px;
  line-height: 1.5;
  color: #555;
}

.page-footer {
  text-align: center;
  padding: 20px;
  color: #6c757d;
  font-size: 0.9rem;
  border-top: 1px solid #eee;
  margin-top: 40px;
}

/* Responsive */
@media (max-width: 768px) {
  .consejos-grid {
    grid-template-columns: 1fr;
  }
  
  .categorias {
    flex-direction: column;
    align-items: stretch;
  }
  
  .page-header h1 {
    font-size: 2rem;
  }
}
</style>