<template>
  <div class="space-y-4">
    <!-- Lista de suscripciones -->
    <SubscriptionCard
      v-for="sub in subscriptions"
      :key="sub.id"
      :subscription="sub"
      @edit="startEdit"
      @delete="removeSubscription"
    />

    <!-- Botón para agregar nueva suscripción -->
    <button
      class="px-4 py-2 bg-blue-600 text-white rounded"
      @click="openCreateForm"
    >
      + Nueva Suscripción
    </button>

    <!-- Formulario -->
    <div v-if="showForm" class="mt-4">
      <SubscriptionForm
        v-model="formData"
        @submit="handleSubmit"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useSubscriptions } from "../composables/useSubscriptions";
import SubscriptionCard from "./SubscriptionCard.vue";
import SubscriptionForm from "./SubscriptionForm.vue";
import type { Subscription } from "../types/Subscription";
import { v4 as uuid } from "uuid";

const { subscriptions, loadSubscriptions, addSubscription, updateSubscription, removeSubscription } = useSubscriptions();

// Control del formulario
const showForm = ref(false);

// formData ahora es Partial<Subscription>, para permitir campos opcionales al crear
const newSubscriptionData = ref<Subscription>({
  id: uuid(), // Asegúrate de generar el ID al crear
  name: "",
  price: 0,
  currency: "HNL",
  frequency: "monthly",
  billingDate: new Date().toISOString().split("T")[0],
});


// Abrir formulario para crear nueva suscripción
const openCreateForm = () => {
  formData.value = {
    name: "",
    price: 0,
    currency: "HNL",
    frequency: "monthly",
    billingDate: new Date().toISOString().split("T")[0],
  };
  showForm.value = true;
};

// Abrir formulario para editar una suscripción existente
const startEdit = (id: string) => {
  const sub = subscriptions.value.find(s => s.id === id);
  if (sub) {
    formData.value = {
      ...sub,
      billingDate: sub.billingDate && new Date().toISOString().split("T")[0],
    };
    showForm.value = true;
  }
};

// Manejar submit del formulario
const handleSubmit = () => {
  // Asegurar que billingDate nunca sea null
  if (!formData.value.billingDate) {
    formData.value.billingDate = new Date().toISOString().split("T")[0];
  }

  if (formData.value.id) {
    // Actualizar
    updateSubscription(formData.value.id, formData.value);
  } else {
    // Crear nueva
    addSubscription({
      ...(formData.value as Subscription),
      id: uuid(),
    });
  }

  showForm.value = false;
};

// Cargar suscripciones al montar el componente
onMounted(() => {
  loadSubscriptions();
});
</script>
