<template>
  <div class="hotel-page">
    <div class="page-header">
      <h1>住宿预订 - 苗寨民宿</h1>
      <p>体验苗家生活，感受民族风情</p>
    </div>
    
    <!-- 搜索框 -->
    <div class="search-box">
      <el-input v-model="keyword" placeholder="搜索民宿名称" style="width: 300px;">
        <template #suffix>
          <el-icon @click="searchHotels"><Search /></el-icon>
        </template>
      </el-input>
      <el-select v-model="priceRange" placeholder="价格区间">
        <el-option label="全部" value="" />
        <el-option label="¥300以下" value="low" />
        <el-option label="¥300-500" value="mid" />
        <el-option label="¥500以上" value="high" />
      </el-select>
    </div>
    
    <!-- 民宿列表 -->
    <div class="hotel-grid">
      <div 
        v-for="hotel in hotels" 
        :key="hotel.id" 
        class="hotel-card card"
        @click="goToDetail(hotel.id)"
      >
        <div class="image-wrapper">
          <img :src="hotel.image || hotel.main_image" :alt="hotel.name">
          <el-badge :value="hotel.rating" type="warning" class="rating-badge" />
        </div>
        <h3>{{ hotel.name }}</h3>
        <p class="address">{{ hotel.address }}</p>
        <div class="facilities">
          <el-tag v-for="facility in hotel.facilities" :key="facility" size="small">{{ facility }}</el-tag>
        </div>
        <div class="price-row">
          <span class="price">¥{{ hotel.price }}<span class="unit">/晚</span></span>
          <span class="original-price">¥{{ hotel.original_price }}</span>
        </div>
      </div>
    </div>
    
    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        layout="prev, pager, next"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import { hotelAPI } from '@/api'

const router = useRouter()

const keyword = ref('')
const priceRange = ref('')
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)
const hotels = ref([])

const mockHotels = [
  { id: 1, name: '古韵苗寨民宿', address: '乌东村古寨路16号', main_image: '/images/hotel/hotel1.jpg', rating: 4.8, price: 388, original_price: 458, facilities: ['免费WiFi', '热水淋浴', '观景阳台'] },
  { id: 2, name: '竹林雅居', address: '乌东村竹林深处', main_image: '/images/hotel/hotel2.jpg', rating: 4.7, price: 458, original_price: 528, facilities: ['免费WiFi', '空调', '独立卫生间'] },
  { id: 3, name: '山水人家', address: '乌东村河边', main_image: '/images/hotel/hotel3.jpg', rating: 4.9, price: 528, original_price: 688, facilities: ['免费WiFi', '热水淋浴', '阳台', '早餐'] },
  { id: 4, name: '苗家小院', address: '乌东村文化广场旁', main_image: '/images/hotel/hotel1.jpg', rating: 4.6, price: 298, original_price: 368, facilities: ['免费WiFi', '热水淋浴'] },
  { id: 5, name: '云端客栈', address: '乌东村山顶', main_image: '/images/hotel/hotel2.jpg', rating: 4.8, price: 688, original_price: 888, facilities: ['免费WiFi', '空调', '观景台', '早餐'] },
  { id: 6, name: '清风阁', address: '乌东村老街', main_image: '/images/hotel/hotel3.jpg', rating: 4.5, price: 328, original_price: 398, facilities: ['免费WiFi', '热水淋浴', '庭院'] }
]

onMounted(async () => {
  await loadHotels()
})

const loadHotels = async () => {
  try {
    const res = await hotelAPI.getList({ keyword: keyword.value, page: currentPage.value, limit: pageSize.value })
    if (res.success && res.data.length > 0) {
      hotels.value = res.data.map(h => ({
        ...h,
        image: h.main_image,
        original_price: Math.round(h.price * 1.2),
        facilities: h.facility_tags ? JSON.parse(h.facility_tags) : []
      }))
      total.value = res.pagination?.total || res.data.length
      return
    }
  } catch (e) {
    console.log('API不可用，使用模拟数据')
  }
  let filtered = [...mockHotels]
  if (priceRange.value === 'low') filtered = filtered.filter(h => h.price < 300)
  if (priceRange.value === 'mid') filtered = filtered.filter(h => h.price >= 300 && h.price <= 500)
  if (priceRange.value === 'high') filtered = filtered.filter(h => h.price > 500)
  hotels.value = filtered.map(h => ({ ...h, image: h.main_image }))
  total.value = filtered.length
}

const searchHotels = () => {
  loadHotels()
}

const goToDetail = (id) => {
  router.push(`/hotel/detail/${id}`)
}
</script>

<style scoped>
.hotel-page {
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
}

.page-header h1 {
  color: var(--color-primary);
  margin-bottom: 10px;
}

.page-header p {
  color: var(--color-text-secondary);
}

.search-box {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  justify-content: center;
}

.hotel-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.hotel-card {
  cursor: pointer;
}

.image-wrapper {
  position: relative;
}

.image-wrapper img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}

.rating-badge {
  position: absolute;
  top: 10px;
  right: 10px;
}

.hotel-card h3 {
  color: var(--color-text-primary);
  margin: 15px 0 5px;
}

.hotel-card .address {
  color: var(--color-text-secondary);
  font-size: 12px;
  margin-bottom: 10px;
}

.facilities {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 10px;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.price {
  color: var(--color-secondary-orange);
  font-size: 20px;
  font-weight: bold;
}

.unit {
  font-size: 14px;
  font-weight: normal;
}

.original-price {
  color: var(--color-text-tertiary);
  font-size: 14px;
  text-decoration: line-through;
}

.pagination {
  margin-top: 30px;
  text-align: center;
}

@media (max-width: 1200px) {
  .hotel-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .hotel-grid { grid-template-columns: 1fr; }
  .search-box { flex-direction: column; align-items: center; }
}
</style>