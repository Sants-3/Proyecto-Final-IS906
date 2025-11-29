<script setup lang="ts">
import { ref } from 'vue';
import type { Subscription } from './types/Subscription';
import { useSubscriptions } from './composables/useSubscriptions';
import SubscriptionForm from './components/SubscriptionForm.vue';
import SubscriptionList from './components/SubscriptionList.vue';

// 1. Lógica de negocio (CRUD y cálculos)
const { 
  subscriptions, 
  totalMonthlyExpenses, 
  addSubscription, 
  updateSubscription, 
  removeSubscription,
  formatCurrency 
} = useSubscriptions();

// 2. Estado de Edición
const editingSubscription = ref<Subscription | null>(null);

// 3. Métodos para manejar el estado

// Maneja la creación y la edición desde el formulario
const handleSave = (formData: Omit<Subscription, 'id'>) => {
  if (editingSubscription.value) {
    // Es Edición
    updateSubscription({ ...formData, id: editingSubscription.value.id });
  } else {
    // Es Creación
    addSubscription(formData);
  }
  // Limpiar el estado de edición después de guardar
  editingSubscription.value = null;
};

// Activa el modo edición (pasa la suscripción al formulario)
const startEdit = (sub: Subscription) => {
  editingSubscription.value = sub;
  // Opcional: Desplazarse hacia la parte superior para ver el formulario en el móvil
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Cancela el modo edición y limpia el formulario
const cancelEdit = () => {
  editingSubscription.value = null;
};
</script>

<template>
    <SubscriptionList />
    <!-- Contenedor principal con fuente y fondo -->
    <div class="min-h-screen font-sans text-slate-800 bg-gray-50">
        
        <!-- HEADER / RESUMEN -->
        <header class="bg-indigo-600 text-white p-6 shadow-lg">
            <div class="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 class="text-3xl font-bold flex items-center gap-2">
                        <!-- Icono simulado, si usaras Phosphor: <i class="ph ph-wallet"></i> -->
                        💳 SubTracker
                    </h1>
                    <p class="text-indigo-200 text-sm mt-1">Controla tus gastos recurrentes</p>
                </div>
                
                <!-- Gasto Total Mensual Estimado -->
                <div class="bg-indigo-700/50 p-4 rounded-xl backdrop-blur-sm border border-indigo-500/30 text-center min-w-[200px]">
                    <p class="text-xs uppercase tracking-wider text-indigo-200 font-semibold mb-1">Gasto Mensual Estimado</p>
                    <div class="text-3xl font-bold">
                        {{ formatCurrency(totalMonthlyExpenses) }}
                        <span class="text-sm font-normal text-indigo-300">HNL</span>
                    </div>
                </div>
            </div>
        </header>

        <!-- CONTENIDO PRINCIPAL (Formulario + Lista) -->
        <main class="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            
            <!-- COLUMNA IZQUIERDA: FORMULARIO (Se mantiene fijo) -->
            <!-- Usamos md:col-span-1 para que ocupe 1/3 del ancho en escritorio -->
            <div class="md:col-span-1">
                <SubscriptionForm 
                    :subscriptionToEdit="editingSubscription"
                    @save="handleSave"
                    @cancel="cancelEdit"
                />
            </div>

            <!-- COLUMNA DERECHA: LISTA (Se estira) -->
            <!-- Usamos md:col-span-2 para que ocupe 2/3 del ancho en escritorio -->
            <div class="md:col-span-2">
                <SubscriptionList 
                    :subscriptions="subscriptions"
                    @edit="startEdit"
                    @delete="removeSubscription"
                />
            </div>

        </main>
    </div>
</template>