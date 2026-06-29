export const WIFI_INFO = {
  name: '房间号',
  password: '8888 8888',
}

const PROVINCE_COLORS = [
  '#c47a4a',
  '#b86b3d',
  '#d4925c',
  '#a85f38',
  '#cc8a5e',
  '#bf7348',
  '#d9a06a',
  '#b06735',
]

// 湖南省固定排第一，其余按行政区划顺序
const OTHER_PROVINCES = [
  { id: 'beijing', name: '北京市' },
  { id: 'tianjin', name: '天津市' },
  { id: 'hebei', name: '河北省' },
  { id: 'shanxi', name: '山西省' },
  { id: 'neimenggu', name: '内蒙古自治区' },
  { id: 'liaoning', name: '辽宁省' },
  { id: 'jilin', name: '吉林省' },
  { id: 'heilongjiang', name: '黑龙江省' },
  { id: 'shanghai', name: '上海市' },
  { id: 'jiangsu', name: '江苏省' },
  { id: 'zhejiang', name: '浙江省' },
  { id: 'anhui', name: '安徽省' },
  { id: 'fujian', name: '福建省' },
  { id: 'jiangxi', name: '江西省' },
  { id: 'shandong', name: '山东省' },
  { id: 'henan', name: '河南省' },
  { id: 'hubei', name: '湖北省' },
  { id: 'guangdong', name: '广东省' },
  { id: 'guangxi', name: '广西壮族自治区' },
  { id: 'hainan', name: '海南省' },
  { id: 'chongqing', name: '重庆市' },
  { id: 'sichuan', name: '四川省' },
  { id: 'guizhou', name: '贵州省' },
  { id: 'yunnan', name: '云南省' },
  { id: 'xizang', name: '西藏自治区' },
  { id: 'shaanxi', name: '陕西省' },
  { id: 'gansu', name: '甘肃省' },
  { id: 'qinghai', name: '青海省' },
  { id: 'ningxia', name: '宁夏回族自治区' },
  { id: 'xinjiang', name: '新疆维吾尔自治区' },
  { id: 'taiwan', name: '台湾省' },
  { id: 'hongkong', name: '香港特别行政区' },
  { id: 'macau', name: '澳门特别行政区' },
]

export const PROVINCES = [
  { id: 'hunan', name: '湖南省' },
  ...OTHER_PROVINCES,
].map((item, index) => ({
  ...item,
  image: `/images/provinces/${item.id}.svg`,
  color: PROVINCE_COLORS[index % PROVINCE_COLORS.length],
}))

export const QR_PLACEHOLDER = '/images/qr-placeholder.svg'

export const BANNER_IMAGE = '/images/banner.svg'
