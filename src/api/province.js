import request from '@/utils/request'

/**
 * 获取省份列表
 * 后续对接真实接口时，直接替换 URL 即可
 */
export function fetchProvinces() {
  return request.get('/provinces')
}

/**
 * 获取省份二维码
 * @param {string} provinceId 省份 ID
 */
export function fetchProvinceQrCode(provinceId) {
  return request.get(`/provinces/${provinceId}/qrcode`)
}

/**
 * 使用示例（在组件中调用）:
 *
 * import { fetchProvinces } from '@/api/province'
 *
 * async function loadData() {
 *   try {
 *     const list = await fetchProvinces()
 *     provinces.value = list
 *   } catch (err) {
 *     console.error(err.message)
 *   }
 * }
 */
