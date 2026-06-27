<template>
  <div class="food-page">
    <div class="page-header">
      <h1>餐饮美食 - 苗家特色</h1>
      <p>正宗苗家菜、农家土特产、原生态食材</p>
    </div>
    
    <!-- 标签切换 -->
    <div class="tab-bar">
      <el-tabs v-model="activeTab" type="card">
        <el-tab-pane label="特色餐厅" name="restaurant">
          <div class="restaurant-list">
            <div 
              v-for="restaurant in restaurants" 
              :key="restaurant.id" 
              class="restaurant-card card"
              @click="goToRestaurantDetail(restaurant.id)"
            >
              <img :src="restaurant.image || restaurant.main_image" :alt="restaurant.name">
              <div class="info">
                <h3>{{ restaurant.name }}</h3>
                <p class="address">{{ restaurant.address }}</p>
                <div class="rating-row">
                  <el-rate :model-value="restaurant.rating" disabled />
                  <span>{{ restaurant.rating }}</span>
                  <span class="separator">|</span>
                  <span>{{ restaurant.reviews }}条评价</span>
                </div>
                <div class="tags">
                  <el-tag v-for="tag in restaurant.tags" :key="tag" size="small">{{ tag }}</el-tag>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="农产品特产" name="farm">
          <div class="farm-grid">
            <div 
              v-for="product in farmProducts" 
              :key="product.id" 
              class="farm-card card"
            >
              <img :src="product.image || product.main_image" :alt="product.name">
              <h3>{{ product.name }}</h3>
              <p class="origin">{{ product.origin }}</p>
              <div class="price-row">
                <span class="price">¥{{ product.price }}/{{ product.spec }}</span>
                <span class="sales">已售{{ product.sales }}件</span>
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
import { restaurantAPI } from '@/api'

const router = useRouter()

const activeTab = ref('restaurant')

const restaurants = ref([])
const farmProducts = ref([])

const mockRestaurants = [
  { id: 1, name: '乌东老字号餐厅', address: '乌东村老街128号', main_image: '/images/food/food1.jpg', rating: 4.8, reviews: 234, tags: ['苗家菜', '老字号', '特色'] },
  { id: 2, name: '苗家土菜馆', address: '乌东村田园路88号', main_image: '/images/food/food2.jpg', rating: 4.6, reviews: 156, tags: ['农家菜', '原生态', '实惠'] },
  { id: 3, name: '茶香居', address: '乌东村茶园路66号', main_image: '/images/food/food3.jpg', rating: 4.9, reviews: 89, tags: ['茶餐', '精致', '环境优美'] },
  { id: 4, name: '苗族风味馆', address: '乌东村文化广场旁', main_image: '/images/food/food1.jpg', rating: 4.7, reviews: 178, tags: ['酸辣', '民族特色', '推荐'] }
]

const mockFarmProducts = [
  { id: 1, name: '乌东茶叶', spec: '500g', price: 128, main_image: '/images/food/food1.jpg', origin: '乌东村茶园', sales: 567 },
  { id: 2, name: '农家腊肉', spec: '1kg', price: 88, main_image: '/images/food/food2.jpg', origin: '乌东村农家', sales: 342 },
  { id: 3, name: '野生蜂蜜', spec: '500g', price: 158, main_image: '/images/food/food3.jpg', origin: '乌东山林', sales: 234 },
  { id: 4, name: '苗家米酒', spec: '500ml', price: 68, main_image: '/images/food/food1.jpg', origin: '乌东村', sales: 456 },
  { id: 5, name: '山野菜干', spec: '200g', price: 38, main_image: '/images/food/food2.jpg', origin: '乌东山区', sales: 289 },
  { id: 6, name: '土鸡蛋', spec: '30枚', price: 45, main_image: '/images/food/food3.jpg', origin: '乌东村农家', sales: 678 }
]

onMounted(async () => {
  await loadRestaurants()
  await loadFarmProducts()
})

const loadRestaurants = async () => {
  try {
    const res = await restaurantAPI.getList()
    if (res.success && res.data.length > 0) {
      restaurants.value = res.data.map(r => ({
        ...r,
        image: r.main_image,
        reviews: 0,
        tags: ['苗家菜']
      }))
      return
    }
  } catch (e) {
    console.log('API不可用，使用模拟数据')
  }
  restaurants.value = mockRestaurants.map(r => ({ ...r, image: r.main_image }))
}

const loadFarmProducts = async () => {
  try {
    const res = await restaurantAPI.getFarmProducts()
    if (res.success && res.data.length > 0) {
      farmProducts.value = res.data.map(p => ({
        ...p,
        image: p.main_image,
        spec: p.spec || '500g'
      }))
      return
    }
  } catch (e) {
    console.log('API不可用，使用模拟数据')
  }
  farmProducts.value = mockFarmProducts.map(p => ({ ...p, image: p.main_image }))
}

const goToRestaurantDetail = (id) => {
  router.push(`/food/restaurant/${id}`)
}
</script>

<style scoped>
.food-page {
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

.restaurant-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.restaurant-card {
  display: flex;
  gap: 20px;
  padding: 20px;
  cursor: pointer;
}

.restaurant-card img {
  width: 200px;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
}

.restaurant-card .info {
  flex: 1;
}

.restaurant-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 10px;
}

.restaurant-card .address {
  color: var(--color-text-secondary);
  font-size: 14px;
  margin-bottom: 10px;
}

.rating-row {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: 10px;
}

.separator {
  margin: 0 10px;
  color: var(--color-border);
}

.tags {
  display: flex;
  gap: 8px;
}

.farm-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.farm-card {
  padding: 15px;
  cursor: pointer;
}

.farm-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
}

.farm-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 5px;
}

.farm-card .origin {
  color: var(--color-text-secondary);
  font-size: 12px;
  margin-bottom: 10px;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  color: var(--color-secondary-orange);
  font-size: 16px;
  font-weight: bold;
}

.sales {
  color: var(--color-text-tertiary);
  font-size: 12px;
}

@media (max-width: 1200px) {
  .restaurant-list { grid-template-columns: 1fr; }
  .farm-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .farm-grid { grid-template-columns: 1fr; }
  .restaurant-card { flex-direction: column; }
  .restaurant-card img { width: 100%; }
}
</style>