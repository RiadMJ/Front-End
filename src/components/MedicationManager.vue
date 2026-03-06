<script setup>
import { ref, onMounted, computed } from 'vue'
import { fetchInventory, createItem, updateItem, deleteItem } from '../services/api'
import MedicationForm from './MedicationForm.vue'
import MedCard from './MedCard.vue'

const inventory = ref([])
const search = ref('')

const filtered = computed(() => {
    if (!search.value) return inventory.value
    return inventory.value.filter(m => m.nom.toLowerCase().includes(search.value.toLowerCase()))
})

const load = async () => {
    try {
        const data = await fetchInventory()
        inventory.value = data
    } catch(e) { console.error(e) }
}

onMounted(load)

const add = async (med) => {
    try {
        await createItem(med)
        load()
    } catch(e) { alert('Erreur ajout') }
}

const remove = async (med) => {
    if(!confirm('Supprimer ?')) return;
    try {
        await deleteItem(med)
        load() // Reload to be sure
    } catch(e) { alert('Erreur suppression') }
}

const update = async (med) => {
    try {
        await updateItem(med)
        load()
    } catch(e) { alert('Erreur mise à jour') }
}

const updateStock = async (med, delta) => {
    const newStock = med.unitesEnStock + delta
    if(newStock < 0) return;
    
    const updated = { ...med, unitesEnStock: newStock }
    await update(updated)
}

</script>

<template>
  <div class="manager-container">
    <div class="controls">
        <input v-model="search" placeholder="Rechercher..." class="search-bar" />
    </div>

    <MedicationForm @add-med="add" />

    <div class="grid">
        <MedCard 
            v-for="med in filtered" 
            :key="med._links.self.href" 
            :med="med" 
            @update="update"
            @delete="remove"
            @update-stock="updateStock"
        />
    </div>
    
    <div v-if="filtered.length === 0" class="empty">Aucun médicament trouvé</div>
  </div>
</template>

<style scoped>
.manager-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

.controls {
    margin-bottom: 20px;
}

.search-bar {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
}

.empty {
    text-align: center;
    color: #666;
    margin-top: 50px;
    font-size: 1.2rem;
}
</style>