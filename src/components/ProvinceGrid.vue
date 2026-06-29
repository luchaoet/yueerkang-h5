<script setup>
import ProvinceCard from './ProvinceCard.vue'

defineProps({
  provinces: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['select'])
</script>

<template>
  <section class="province-grid">
    <ProvinceCard
      v-for="item in provinces"
      :key="item.id"
      :province="item"
      @click="$emit('select', $event)"
    />
  </section>
</template>

<style scoped>
.province-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 14px 12px 24px;
}
</style>
