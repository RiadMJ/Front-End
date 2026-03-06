<script setup>
import { ref } from 'vue'

const props = defineProps({
  med: { type: Object, required: true }
})
const emit = defineEmits(['update', 'delete', 'update-stock'])

const isEdit = ref(false)
const editedMed = ref({ ...props.med })

const save = () => {
    emit('update', editedMed.value)
    isEdit.value = false
}

const cancel = () => {
    editedMed.value = { ...props.med }
    isEdit.value = false
}
</script>

<template>
  <div class="med-card">
    <div v-if="!isEdit" class="med-view">
        <div class="med-image">
            <img v-if="med.imageURL" :src="med.imageURL" alt="" />
            <div v-else class="placeholder">Img</div>
        </div>
        
        <div class="med-info">
            <h4>{{ med.nom }}</h4>
            <p class="packaging">{{ med.quantiteParUnite }}</p>
            <div class="stock-badge" :class="{ 'warning': med.unitesEnStock < 5, 'danger': med.unitesEnStock <= 0 }">
                Stock: {{ med.unitesEnStock }}
            </div>
        </div>

        <div class="med-actions">
            <div class="stock-btn-group">
                <button @click="$emit('update-stock', med, -1)" title="Vendre">-</button>
                <button @click="$emit('update-stock', med, 1)" title="Réceptionner">+</button>
            </div>
            <button class="btn-edit" @click="isEdit = true">Modifier</button>
            <button class="btn-delete" @click="$emit('delete', med)">X</button>
        </div>
    </div>

    <div v-else class="med-edit">
        <input v-model="editedMed.nom" placeholder="Nom" />
        <input v-model.number="editedMed.unitesEnStock" type="number" placeholder="Stock" />
        <input v-model="editedMed.quantiteParUnite" placeholder="Format" />
        <input v-model="editedMed.imageURL" placeholder="Image URL" />
        <div class="edit-buttons">
            <button @click="save" class="btn-save">OK</button>
            <button @click="cancel" class="btn-cancel">Annuler</button>
        </div>
    </div>
  </div>
</template>

<style scoped>
.med-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.06);
  padding: 15px;
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid #eef0f5;
  transition: transform 0.2s;
}

.med-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.med-view {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.med-image {
    height: 120px;
    background-color: #f8f9fa;
    border-radius: 4px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.med-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.placeholder {
    color: #adb5bd;
    font-size: 0.8rem;
}

.med-info h4 {
    margin: 0 0 5px 0;
    color: #343a40;
    font-size: 1.05rem;
}

.packaging {
    color: #868e96;
    font-size: 0.85rem;
    margin: 0 0 10px 0;
}

.stock-badge {
    background-color: #e9ecef;
    color: #495057;
    font-size: 0.8rem;
    padding: 4px 8px;
    border-radius: 12px;
    display: inline-block;
    font-weight: 600;
}

.stock-badge.warning {
    background-color: #fff3cd;
    color: #856404;
}

.stock-badge.danger {
    background-color: #f8d7da;
    color: #721c24;
}

.med-actions {
    margin-top: auto;
    padding-top: 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}

.stock-btn-group {
    display: flex;
    gap: 5px;
}

.stock-btn-group button {
    background-color: #f1f3f5;
    border: 1px solid #ced4da;
    border-radius: 4px;
    width: 28px;
    height: 28px;
    cursor: pointer;
    font-weight: bold;
    color: #495057;
}

.stock-btn-group button:hover {
    background-color: #e9ecef;
}

.btn-edit {
    background: none;
    border: 1px solid #dee2e6;
    padding: 5px 10px;
    border-radius: 4px;
    color: #495057;
    font-size: 0.8rem;
    cursor: pointer;
}

.btn-delete {
    background-color: #ffeebc; /* Soft red bg */
    border: none;
    color: #d63031;
    width: 28px;
    height: 28px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
}

.med-edit {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.med-edit input {
    width: 100%;
    padding: 6px;
    border: 1px solid #ced4da;
    border-radius: 4px;
}

.edit-buttons {
    display: flex;
    gap: 5px;
    margin-top: 5px;
}

.edit-buttons button {
    flex: 1;
    padding: 6px;
    border: none;
    border-radius: 4px;
    font-size: 0.8rem;
    cursor: pointer;
}

.btn-save { background-color: #2ecc71; color: white; }
.btn-cancel { background-color: #95a5a6; color: white; }

</style>