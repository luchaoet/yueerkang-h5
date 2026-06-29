<script setup>
import { ref, onMounted } from 'vue'
import Banner from '@/components/Banner.vue'
import ProvinceGrid from '@/components/ProvinceGrid.vue'
import QrModal from '@/components/QrModal.vue'
import { WIFI_INFO, PROVINCES, QR_PLACEHOLDER } from '@/data/constants'
// import { fetchProvinces } from '@/api/province'

const provinces = ref([...PROVINCES])
const modalVisible = ref(false)
const selectedProvince = ref(null)

function handleSelect(province) {
  selectedProvince.value = province
  modalVisible.value = true
}

function handleCloseModal() {
  modalVisible.value = false
}

/**
 * 后续接入 API 时，取消注释以下代码替换本地数据
 */
onMounted(async () => {
  // try {
  //   const list = await fetchProvinces()
  //   provinces.value = list
  // } catch (err) {
  //   console.error('获取省份列表失败:', err.message)
  // }
})
</script>

<template>
  <div class="page">
    <Banner :wifi-name="WIFI_INFO.name" :wifi-password="WIFI_INFO.password" />
    <ProvinceGrid :provinces="provinces" @select="handleSelect" />
    <QrModal
      :visible="modalVisible"
      :title="selectedProvince?.name"
      :qr-image="QR_PLACEHOLDER"
      @close="handleCloseModal"
    />
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: #e9b88e;
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
