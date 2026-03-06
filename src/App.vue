<script setup>
import Manager from './components/MedicationManager.vue'
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <h1>Gestion Pharmacie</h1>
    </header>
    <main>
      <Manager />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  font-family: 'Segoe UI', sans-serif;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.app-header {
  background: white;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

h1 {
  margin: 0;
  color: #2c3e50;
  font-size: 1.5rem;
  letter-spacing: 0.5px;
}
</style>