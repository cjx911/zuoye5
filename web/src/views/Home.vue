<template>
  <div class="home">
    <!-- Banner区域 -->
    <div class="banner">
      <el-carousel height="400px">
        <el-carousel-item v-for="item in banners" :key="item.id">
          <img :src="item.image" :alt="item.title" class="banner-image">
        </el-carousel-item>
      </el-carousel>
    </div>
    
    <!-- 功能入口 -->
    <div class="module-grid">
      <div class="module-card" @click="goTo('/clothing')">
      <el-icon :size="48"><ShoppingCart /></el-icon>
      <h3>衣 - 非遗商品</h3>
      <p>苗族银饰、蜡染、刺绣</p>
    </div>
    
    <div class="module-card" @click="goTo('/food')">
      <el-icon :size="48"><Bowl /></el-icon>
      <h3>食 - 餐饮美食</h3>
      <p>苗家特色餐厅、农产品</p>
    </div>
      
      <div class="module-card" @click="goTo('/hotel')">
        <el-icon :size="48"><House /></el-icon>
        <h3>住 - 住宿预订</h3>
        <p>苗寨民宿、特色客栈</p>
      </div>
      
      <div class="module-card" @click="goTo('/travel')">
        <el-icon :size="48"><MapLocation /></el-icon>
        <h3>行 - 线路订票</h3>
        <p>景区门票、旅游线路</p>
      </div>
      
      <div class="module-card" @click="goTo('/community')">
      <el-icon :size="48"><ChatRound /></el-icon>
      <h3>社区 - 游记分享</h3>
      <p>照片分享、互动交流</p>
    </div>
    </div>
    
    <!-- 推荐内容 -->
    <div class="recommendations">
      <h2>热门推荐</h2>
      <div class="recommend-grid">
        <div v-for="item in recommendations" :key="item.id" class="recommend-card card">
          <img :src="item.image" :alt="item.title">
          <h4>{{ item.title }}</h4>
          <p class="text-price">¥{{ item.price }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ShoppingCart, Bowl, House, MapLocation, ChatRound } from '@element-plus/icons-vue'
import request from '@/api/request'

const router = useRouter()

const banners = ref([
  { id: 1, image: '/images/banner/banner1.jpg', title: '乌东苗寨美景' },
  { id: 2, image: '/images/banner/banner2.jpg', title: '苗族银饰工艺' },
  { id: 3, image: '/images/banner/banner3.jpg', title: '苗家美食' }
])

const recommendations = ref([])

const mockRecommendations = [
  { id: 1, title: '苗族银饰项链', price: 368, image: '/images/clothing/clothing1.jpg' },
  { id: 2, title: '苗族蜡染长裙', price: 298, image: '/images/clothing/clothing2.png' },
  { id: 3, title: '苗族刺绣手包', price: 168, image: '/images/clothing/clothing3.jpg' },
  { id: 4, title: '古韵苗寨民宿', price: 388, image: '/images/hotel/hotel1.jpg' },
  { id: 5, title: '乌东茶叶', price: 128, image: '/images/food/food1.jpg' },
  { id: 6, title: '乌东非遗文化一日游', price: 198, image: '/images/travel/travel1.jpg' },
  { id: 7, title: '苗家土菜馆', price: 88, image: '/images/food/food2.jpg' },
  { id: 8, title: '竹林雅居', price: 458, image: '/images/hotel/hotel2.jpg' }
]

onMounted(async () => {
  await loadRecommendations()
})

const loadRecommendations = async () => {
  try {
    const res = await request.get('/recommend')
    if (res.success && res.data) {
      const all = [
        ...(res.data.products || []),
        ...(res.data.hotels || []),
        ...(res.data.restaurants || []),
        ...(res.data.routes || [])
      ]
      if (all.length > 0) {
        recommendations.value = all.slice(0, 8).map(item => ({
          id: item.id,
          title: item.title || item.name,
          price: item.price,
          image: item.image || '/images/banner/banner1.jpg'
        }))
        return
      }
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  recommendations.value = mockRecommendations
}

const goTo = (path) => {
  router.push(path)
}
</script>

<style scoped>
.home {
  padding: 20px 0;
}

.banner {
  margin-bottom: 40px;
}

.banner-image {
  width: 100%;
  height: 400px;
  object-fit: cover;
}

.module-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.module-card {
  background: var(--color-bg-primary);
  padding: 30px 20px;
  text-align: center;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: all 0.3s;
}

.module-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.10);
}

.module-card h3 {
  margin: 10px 0;
  color: var(--color-primary);
}

.module-card p {
  color: var(--color-text-secondary);
  font-size: 12px;
}

.recommendations {
  margin-top: 40px;
}

.recommendations h2 {
  margin-bottom: 20px;
  color: var(--color-primary);
}

.recommend-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.recommend-card {
  cursor: pointer;
}

.recommend-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
}

.recommend-card h4 {
  margin: 10px 0;
  color: var(--color-text-primary);
}

@media (max-width: 1200px) {
  .module-grid { grid-template-columns: repeat(3, 1fr); }
  .recommend-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 768px) {
  .module-grid { grid-template-columns: repeat(2, 1fr); }
  .recommend-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>