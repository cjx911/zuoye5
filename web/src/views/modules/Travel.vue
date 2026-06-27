<template>
  <div class="travel-page">
    <div class="page-header">
      <h1>旅游线路 - 乌东之旅</h1>
      <p>探索乌东美景，体验非遗文化</p>
    </div>
    
    <!-- 标签切换 -->
    <div class="tab-bar">
      <el-tabs v-model="activeTab" type="card">
        <el-tab-pane label="旅游线路" name="route">
          <div class="route-list">
            <div 
              v-for="route in routes" 
              :key="route.id" 
              class="route-card card"
              @click="goToRouteDetail(route.id)"
            >
              <img :src="route.image || route.main_image" :alt="route.name">
              <div class="info">
                <h3>{{ route.name }}</h3>
                <p class="description">{{ route.description }}</p>
                <div class="duration">⏱️ {{ route.duration }}</div>
                <div class="highlights">
                  <el-tag v-for="highlight in route.highlights" :key="highlight" size="small">{{ highlight }}</el-tag>
                </div>
                <div class="price-row">
                  <span class="price">¥{{ route.price }}<span class="unit">/人</span></span>
                  <span class="sales">已售{{ route.sales }}人</span>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="景区门票" name="ticket">
          <div class="ticket-grid">
            <div 
              v-for="ticket in tickets" 
              :key="ticket.id" 
              class="ticket-card card"
            >
              <img :src="ticket.image || ticket.main_image" :alt="ticket.name">
              <h3>{{ ticket.name }}</h3>
              <p class="desc">{{ ticket.description }}</p>
              <div class="valid">有效期: {{ ticket.valid_days }}天</div>
              <div class="price-row">
                <span class="price">¥{{ ticket.price }}</span>
                <span class="stock">库存: {{ ticket.stock }}张</span>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { travelAPI } from '@/api'

const router = useRouter()

const activeTab = ref('route')
const routes = ref([])
const tickets = ref([])

const mockRoutes = [
  { id: 1, name: '乌东非遗文化一日游', description: '探访苗寨古村，体验非遗手工艺', main_image: '/images/travel/travel1.jpg', duration: '1天', price: 198, sales: 345, highlights: ['苗寨参观', '银饰体验', '特色午餐'] },
  { id: 2, name: '苗寨深度游', description: '深度体验苗族文化与生活', main_image: '/images/travel/travel2.png', duration: '2天1晚', price: 388, sales: 234, highlights: ['古寨夜游', '蜡染体验', '苗家晚宴'] },
  { id: 3, name: '茶园采茶体验之旅', description: '漫步茶园，体验采茶制茶', main_image: '/images/banner/banner3.jpg', duration: '1天', price: 268, sales: 189, highlights: ['茶园漫步', '采茶体验', '茶艺表演'] },
  { id: 4, name: '乌东山水风光游', description: '欣赏乌东山水美景', main_image: '/images/travel/travel1.jpg', duration: '1天', price: 158, sales: 456, highlights: ['山间徒步', '瀑布观赏', '农家午餐'] }
]

const mockTickets = [
  { id: 1, name: '乌东苗寨门票', description: '参观乌东苗寨核心景区', main_image: '/images/travel/travel1.jpg', price: 68, stock: 500, valid_days: 1 },
  { id: 2, name: '非遗文化体验馆', description: '体验苗族银饰、蜡染工艺', main_image: '/images/clothing/clothing1.jpg', price: 88, stock: 200, valid_days: 1 },
  { id: 3, name: '茶园观光门票', description: '参观乌东茶园，品茶观景', main_image: '/images/banner/banner3.jpg', price: 48, stock: 300, valid_days: 1 },
  { id: 4, name: '苗家歌舞晚会', description: '观赏苗族传统歌舞表演', main_image: '/images/travel/travel2.png', price: 58, stock: 150, valid_days: 1 }
]

onMounted(async () => {
  await loadRoutes()
  await loadTickets()
})

const loadRoutes = async () => {
  try {
    const res = await travelAPI.getRoutes()
    if (res.success && res.data.length > 0) {
      routes.value = res.data.map(r => ({
        ...r,
        image: r.main_image,
        highlights: r.highlights ? JSON.parse(r.highlights) : [],
        sales: 0
      }))
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  routes.value = mockRoutes.map(r => ({ ...r, image: r.main_image }))
}

const loadTickets = async () => {
  try {
    const res = await travelAPI.getTickets()
    if (res.success && res.data.length > 0) {
      tickets.value = res.data.map(t => ({ ...t, image: t.main_image }))
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  tickets.value = mockTickets.map(t => ({ ...t, image: t.main_image }))
}

const goToRouteDetail = (id) => {
  router.push(`/travel/detail/${id}`)
}
</script>

<style scoped>
.travel-page {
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

.tab-bar {
  margin-top: 20px;
}

.route-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.route-card {
  display: flex;
  gap: 20px;
  padding: 20px;
  cursor: pointer;
}

.route-card img {
  width: 250px;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
}

.route-card .info {
  flex: 1;
}

.route-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 10px;
}

.route-card .description {
  color: var(--color-text-secondary);
  font-size: 14px;
  margin-bottom: 10px;
}

.route-card .duration {
  color: var(--color-text-secondary);
  font-size: 14px;
  margin-bottom: 10px;
}

.highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.sales {
  color: var(--color-text-secondary);
  font-size: 14px;
}

.ticket-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.ticket-card {
  padding: 15px;
  cursor: pointer;
}

.ticket-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
}

.ticket-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 5px;
}

.ticket-card .desc {
  color: var(--color-text-secondary);
  font-size: 12px;
  margin-bottom: 10px;
}

.ticket-card .valid {
  color: var(--color-text-tertiary);
  font-size: 12px;
  margin-bottom: 10px;
}

.ticket-card .stock {
  color: var(--color-text-secondary);
  font-size: 12px;
}

@media (max-width: 1200px) {
  .route-list { grid-template-columns: 1fr; }
  .ticket-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 768px) {
  .ticket-grid { grid-template-columns: repeat(2, 1fr); }
  .route-card { flex-direction: column; }
  .route-card img { width: 100%; }
}
</style>