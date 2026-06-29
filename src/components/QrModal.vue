<script setup>
import { watch } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  qrImage: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['close'])

function handleClose() {
  emit('close')
}

function handleMaskClick() {
  handleClose()
}

watch(
  () => props.visible,
  (val) => {
    document.body.style.overflow = val ? 'hidden' : ''
  }
)
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="visible" class="modal-mask" @click.self="handleMaskClick">
        <div class="modal-panel">
          <button class="modal-close" type="button" aria-label="关闭" @click="handleClose">
            ×
          </button>
          <h3 v-if="title" class="modal-title">{{ title }}</h3>
          <div class="qr-wrap">
            <img class="qr-image" :src="qrImage" alt="二维码" />
          </div>
          <p class="modal-tip">请扫描二维码</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-mask {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.55);
}

.modal-panel {
  position: relative;
  width: 100%;
  max-width: 300px;
  padding: 28px 20px 24px;
  border-radius: 16px;
  background: #fff;
  text-align: center;
}

.modal-close {
  position: absolute;
  top: 8px;
  right: 12px;
  width: 32px;
  height: 32px;
  font-size: 24px;
  line-height: 1;
  color: #999;
}

.modal-title {
  margin-bottom: 16px;
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.qr-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 200px;
  margin: 0 auto;
  padding: 12px;
  border: 1px solid #eee;
  border-radius: 8px;
  background: #fafafa;
}

.qr-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.modal-tip {
  margin-top: 14px;
  font-size: 13px;
  color: #999;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
