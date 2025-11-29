<template>
  <div class="border p-4 rounded shadow">
    <h2 class="font-bold">{{ subscription.name }}</h2>
    <p>Precio: {{ subscription.price }} {{ subscription.currency }}</p>
    <p>Frecuencia: {{ subscription.frequency }}</p>
    <div class="mt-2 flex gap-2">
      <button @click="edit" class="bg-green-500 text-white px-2 rounded">Editar</button>
      <button @click="$emit('deleted')" class="bg-red-500 text-white px-2 rounded">Eliminar</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Subscription } from "../types/Subscription";
import { ref } from "vue";

defineProps<{
  subscription: Subscription;
}>();

const emit = defineEmits<{
  (e: "deleted"): void;
  (e: "edited", sub: Subscription): void;
}>();

const edit = () => {
  // Emitimos el objeto completo para que el formulario lo pueda manejar
  emit("edited", props.subscription);
};
</script>
