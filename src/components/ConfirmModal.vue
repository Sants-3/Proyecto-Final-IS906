<template>
  <div class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
    <div class="bg-white p-6 rounded shadow-lg w-80">
      <h2 class="text-lg font-semibold mb-4">¿Confirmar eliminación?</h2>

      <p class="text-sm mb-6">Esta acción no se puede deshacer.</p>

      <div class="flex justify-end gap-2">
        <button
          class="px-3 py-1 bg-gray-300 rounded"
          @click="$emit('cancel')"
        >
          Cancelar
        </button>

        <button
          class="px-3 py-1 bg-red-600 text-white rounded"
          @click="$emit('confirm')"
        >
          Eliminar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineEmits(["confirm", "cancel"]);
</script>
