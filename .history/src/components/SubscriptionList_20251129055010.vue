<template>
  <div class="space-y-4">
    <!-- Título del contenedor -->
    <h2 class="text-2xl font-bold text-gray-900 mb-2">Tus suscripciones</h2>

    <!-- Contenedor con scroll -->
    <div class="bg-white shadow rounded-xl p-4 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 space-y-4">
      <SubscriptionCard
        v-for="sub in subscriptions"
        :key="sub.id"
        :subscription="sub"
        @edit="startEdit"
        @delete="removeSubscription"
      />
    </div>

    <button
      class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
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

const showForm = ref(false);
const formData = ref<Partial<Subscription>>({});

const openCreateForm = () => {
  formData.value = {
    name: "",
    price: 0,
    currency: "HNL",
    frequency: "monthly",
    billingDate: new Date().toISOString().split("T")[0]!,
  };
  showForm.value = true;
};

const startEdit = (id: string) => {
  const sub = subscriptions.value.find(s => s.id === id);
  if (sub) {
    formData.value = { ...sub };
    showForm.value = true;
  }
};

const handleSubmit = () => {
  if (formData.value.id) {
    updateSubscription(formData.value.id, formData.value as Subscription);
  } else {
    const newSubscription: Subscription = {
      ...(formData.value as Subscription),
      id: uuid(),
    };
    addSubscription(newSubscription);
  }
  showForm.value = false;
};

onMounted(() => {
  loadSubscriptions();
});
</script>
