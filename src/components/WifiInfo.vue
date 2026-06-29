<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="wifi-info">
    <p class="wifi-line">WIFI名称：{{ name }}</p>
    <p class="wifi-line">密码：{{ password }}</p>
  </div>
</template>

<style scoped>
.wifi-info {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 10px 14px;
  background: rgba(0, 0, 0, 0.55);
  border-radius: 8px;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.wifi-line {
  font-size: 13px;
  line-height: 1.6;
  color: #fff;
  white-space: nowrap;
  text-align: right;
}
</style>
