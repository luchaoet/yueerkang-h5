<script setup>
defineProps({
  province: {
    type: Object,
    required: true,
  },
})

defineEmits(['click'])
</script>

<template>
  <button class="province-card" type="button" @click="$emit('click', province)">
    <div class="card-image-wrap">
      <img class="card-image" :src="province.image" :alt="province.name" />
    </div>
    <div class="card-title">{{ province.name }}</div>
  </button>
</template>

<style scoped>
.province-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background: #d4925c;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transition: transform 0.15s ease;
  -webkit-tap-highlight-color: transparent;
}

.province-card:active {
  transform: scale(0.97);
}

.card-image-wrap {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #c47a4a;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-title {
  padding: 12px 8px;
  font-size: 15px;
  font-weight: 500;
  text-align: center;
  color: #fff;
  background: rgba(0, 0, 0, 0.08);
  letter-spacing: 0.5px;
}
</style>
