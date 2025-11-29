<template>
  <div class="space-y-4">
    <SubscriptionCard
      v-for="sub in subscriptions"
      :key="sub.id"
      :subscription="sub"
      @edit="startEdit"
      @delete="removeSubscription"
    />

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
import { ref } from "process";

const { subscriptions, loadSubscriptions, addSubscription, updateSubscription, removeSubscription } = useSubscriptions();

const showForm = ref(false);
const formData = ref<Subscription>({
  id: "",
  name: "",
  price: 0,
  currency: "HNL",
  frequency: "monthly",
  billingDate: new Date().toISOString().split("T")[0],
});

const openCreateForm = () => {
  Object.assign(formData.value, {
    id: "",
    name: "",
    price: 0,
    currency: "HNL",
    frequency: "monthly",
    billingDate: new Date().toISOString().split("T")[0],
  });
  showForm.value = true;
};

const startEdit = (id: string) => {
  const sub = subscriptions.value.find(s => s.id === id);
  if (sub) {
    Object.assign(formData.value, { ...sub, billingDate: sub.billingDate || new Date().toISOString().split("T")[0] });
    showForm.value = true;
  }
};

const handleSubmit = () => {
  if (!formData.value.billingDate) {
    formData.value.billingDate = new Date().toISOString().split("T")[0];
  }

  if (formData.value.id) {
    updateSubscription(formData.value.id, formData.value);
  } else {
    addSubscription({ ...formData.value, id: uuid() });
  }
  showForm.value = false;
};

onMounted(() => {
  loadSubscriptions();
})
</script>
