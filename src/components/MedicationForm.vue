<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-med'])

const nom = ref('')
const stock = ref(1)
const packaging = ref('')
const imageUrl = ref('')

const resetForm = () => {
  nom.value = ''
  stock.value = 1
  packaging.value = ''
  imageUrl.value = ''
}

const submit = () => {
    if(!nom.value) return;
    
    emit('add-med', {
        nom: nom.value,
        uniteEnStock: stock.value,
        quantiteParUnite: packaging.value,
        imageURL: imageUrl.value
    })
    
    resetForm()
}
</script>

<template>
  <div class="add-form-container">
    <h3>Ajouter un médicament</h3>
    <form @submit.prevent="submit" class="med-form">
      <div class="input-group">
        <input v-model="nom" type="text" placeholder="Nom du médicament" required />
      </div>
      <div class="input-group">
        <input v-model.number="stock" type="number" placeholder="Qté" min="0" required />
      </div>
      <div class="input-group">
        <input v-model="packaging" type="text" placeholder="Ex: Boîte de 10" required />
      </div>
      <div class="input-group">
        <input v-model="imageUrl" type="text" placeholder="URL Image (Optionnel)" />
      </div>
      <button type="submit" class="btn-submit">Valider</button>
    </form>
  </div>
</template>

<style scoped>
.add-form-container {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 25px;
  border: 1px solid #e1e4e8;
}

h3 {
  margin-top: 0;
  color: #2c3e50;
  font-size: 1.1rem;
  margin-bottom: 15px;
}

.med-form {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}

.input-group {
    flex: 1;
    min-width: 150px;
}

input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

input:focus {
    outline: none;
    border-color: #3498db;
}

.btn-submit {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-submit:hover {
  background-color: #2980b9;
}
</style>