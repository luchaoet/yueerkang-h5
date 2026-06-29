<script setup>
import { computed } from 'vue'
import WifiInfo from './WifiInfo.vue'
import { BANNER_IMAGE } from '@/data/constants'

const props = defineProps({
  wifiName: String,
  wifiPassword: String,
  src: {
    type: String,
    default: BANNER_IMAGE,
  },
  type: {
    type: String,
    default: 'image',
    validator: (v) => ['image', 'video'].includes(v),
  },
})

const isVideo = computed(() => {
  if (props.type === 'video') return true
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(props.src)
})
</script>

<template>
  <section class="banner">
    <video
      v-if="isVideo"
      class="banner-media"
      :src="src"
      autoplay
      muted
      loop
      playsinline
      webkit-playsinline
    />
    <img v-else class="banner-media" :src="src" alt="banner" />
    <WifiInfo :name="wifiName" :password="wifiPassword" />
  </section>
</template>

<style scoped>
.banner {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #1a1a2e;
}

.banner-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
