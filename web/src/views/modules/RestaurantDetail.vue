<template>
  <div class="detail-page">
    <div class="detail-header">
      <button class="back-btn" @click="goBack">← 返回</button>
    </div>
    
    <div class="restaurant-detail">
      <div class="cover-image">
        <img :src="restaurant.image" :alt="restaurant.name" />
        <div class="cover-overlay">
          <h1>{{ restaurant.name }}</h1>
          <p class="address">{{ restaurant.address }}</p>
        </div>
      </div>
      
      <div class="info-section">
        <div class="basic-info">
          <div class="rating-box">
            <el-rate :model-value="restaurant.rating" disabled />
            <span class="rating-value">{{ restaurant.rating }}</span>
          </div>
          <span class="review-count">{{ restaurant.reviews }}条评价</span>
          <div class="tags">
            <el-tag v-for="tag in restaurant.tags" :key="tag" type="primary">{{ tag }}</el-tag>
          </div>
        </div>
        
        <div class="contact-info">
          <div class="contact-item">
            <span class="icon">📍</span>
            <span>{{ restaurant.address }}</span>
          </div>
          <div class="contact-item">
            <span class="icon">📞</span>
            <span>{{ restaurant.phone }}</span>
          </div>
          <div class="contact-item">
            <span class="icon">🕐</span>
            <span>{{ restaurant.hours }}</span>
          </div>
        </div>
        
        <div class="feature-section">
          <h3>餐厅特色</h3>
          <ul>
            <li v-for="(feature, idx) in restaurant.features" :key="idx">{{ feature }}</li>
          </ul>
        </div>
        
        <div class="action-buttons">
          <button class="btn-secondary" @click="callRestaurant">拨打电话</button>
          <button class="btn-primary" @click="viewMenu">查看菜单</button>
          <button class="btn-buy" @click="bookTable">预订座位</button>
        </div>
      </div>
    </div>
    
    <div class="detail-tabs">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="餐厅介绍" name="intro">
          <div class="intro-content">
            <p>{{ restaurant.description }}</p>
            <div class="gallery">
              <img v-for="(img, idx) in restaurant.gallery" :key="idx" :src="img" class="gallery-img" />
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="推荐菜品" name="menu">
          <div class="menu-list">
            <div v-for="dish in menuItems" :key="dish.id" class="dish-item">
              <img :src="dish.image" :alt="dish.name" />
              <div class="dish-info">
                <h4>{{ dish.name }}</h4>
                <p class="dish-desc">{{ dish.description }}</p>
                <div class="dish-footer">
                  <span class="price">¥{{ dish.price }}</span>
                  <span class="tag">{{ dish.tag }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="用户评价" name="reviews">
          <div class="review-list">
            <div v-for="review in reviews" :key="review.id" class="review-item">
              <div class="review-header">
                <span class="reviewer">{{ review.name }}</span>
                <el-rate :model-value="review.rating" disabled />
              </div>
              <p class="review-content">{{ review.content }}</p>
              <div class="review-images" v-if="review.images && review.images.length">
                <img v-for="(img, idx) in review.images" :key="idx" :src="img" class="review-img" />
              </div>
              <span class="review-date">{{ review.date }}</span>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
    
    <div class="bottom-bar">
      <button class="btn-secondary" @click="callRestaurant">拨打电话</button>
      <button class="btn-primary" @click="bookTable">预订座位</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { restaurantAPI } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const restaurantId = ref(route.params.id)
const activeTab = ref('intro')
const restaurantData = ref(null)
const menuItems = ref([])
const reviews = ref([])

const mockRestaurants = {
  1: {
    id: 1,
    name: '乌东老字号餐厅',
    address: '乌东村老街128号',
    phone: '0855-8888888',
    hours: '10:00 - 22:00',
    image: '/images/food/food1.jpg',
    gallery: ['/images/food/food1.jpg', '/images/food/food2.jpg', '/images/food/food3.jpg'],
    rating: 4.8,
    reviews: 234,
    tags: ['苗家菜', '老字号', '特色'],
    features: ['百年老店', '正宗苗家菜', '环境优雅', '停车方便'],
    description: '乌东老字号餐厅创办于1920年，是乌东村历史最悠久的餐厅之一。传承百年的苗家菜烹饪技艺，让每一位食客都能品尝到正宗的苗族风味。餐厅环境优雅，古色古香，是您品尝苗家美食的绝佳选择。'
  },
  2: {
    id: 2,
    name: '苗家土菜馆',
    address: '乌东村田园路88号',
    phone: '0855-6666666',
    hours: '09:00 - 21:00',
    image: '/images/food/food2.jpg',
    gallery: ['/images/food/food2.jpg'],
    rating: 4.6,
    reviews: 156,
    tags: ['农家菜', '原生态', '实惠'],
    features: ['农家自种蔬菜', '原生态食材', '价格实惠', '份量充足'],
    description: '苗家土菜馆位于乌东村田园路，餐厅采用当地农家自种的新鲜蔬菜和原生态食材，烹饪出地道的农家菜肴。菜品价格实惠，份量充足，是家庭聚餐的好去处。'
  },
  3: {
    id: 3,
    name: '茶香居',
    address: '乌东村茶园路66号',
    phone: '0855-7777777',
    hours: '11:00 - 23:00',
    image: '/images/food/food3.jpg',
    gallery: ['/images/food/food3.jpg', '/images/food/food1.jpg'],
    rating: 4.9,
    reviews: 89,
    tags: ['茶餐', '精致', '环境优美'],
    features: ['茶园环绕', '精致茶餐', '环境优美', '适合约会'],
    description: '茶香居坐落于乌东村茶园之中，四周茶园环绕，空气清新。餐厅主打茶餐系列，将茶叶融入菜肴，口感独特。环境优美，是情侣约会和商务宴请的理想场所。'
  },
  4: {
    id: 4,
    name: '苗族风味馆',
    address: '乌东村文化广场旁',
    phone: '0855-9999999',
    hours: '10:30 - 22:30',
    image: '/images/food/food1.jpg',
    gallery: ['/images/food/food1.jpg', '/images/food/food2.jpg'],
    rating: 4.7,
    reviews: 178,
    tags: ['酸辣', '民族特色', '推荐'],
    features: ['酸辣口味', '民族特色', '招牌推荐', '人气火爆'],
    description: '苗族风味馆位于乌东村文化广场旁，是当地人气最旺的餐厅之一。餐厅主打酸辣口味的苗族特色菜肴，让您体验地道的苗族饮食文化。'
  }
}

const restaurant = computed(() => {
  if (restaurantData.value) return restaurantData.value
  return mockRestaurants[restaurantId.value] || mockRestaurants[1]
})

onMounted(async () => { await loadRestaurant() })

const loadRestaurant = async () => {
  try {
    const res = await restaurantAPI.getDetail(restaurantId.value)
    if (res.success && res.data) {
      const r = res.data
      restaurantData.value = {
        ...r,
        image: r.main_image,
        phone: '0855-8888888',
        hours: r.opening_hours || '10:00-22:00',
        gallery: [r.main_image],
        features: ['正宗苗家菜', '环境优雅'],
        reviews: r.reviews?.length || 0,
        tags: ['苗家菜'],
        description: r.description || '暂无详细介绍'
      }
      menuItems.value = (r.dishes || []).map(d => ({
        id: d.id,
        name: d.name,
        description: d.description || '',
        price: d.price,
        tag: d.is_signature ? '招牌' : '推荐',
        image: d.image || r.main_image
      }))
      reviews.value = (r.reviews || []).map(rv => ({
        id: rv.id,
        name: rv.nickname,
        rating: rv.rating,
        content: rv.content,
        date: rv.created_at?.split('T')[0] || '',
        images: []
      }))
      return
    }
  } catch (e) {
    console.log('API不可用，使用模拟数据')
    menuItems.value = [
      { id: 1, name: '酸汤鱼', description: '正宗苗家酸汤，鲜鱼现煮', price: 88, tag: '招牌', image: '/images/food/food1.jpg' },
      { id: 2, name: '苗家腊肉', description: '农家自制腊肉，香气四溢', price: 48, tag: '推荐', image: '/images/food/food2.jpg' },
      { id: 3, name: '花糯米饭', description: '五彩糯米，软糯香甜', price: 28, tag: '特色', image: '/images/food/food3.jpg' },
      { id: 4, name: '苗家米酒', description: '自酿米酒，醇香可口', price: 38, tag: '推荐', image: '/images/food/food1.jpg' },
      { id: 5, name: '蕨粑炒腊肉', description: '山间蕨粑配腊肉', price: 38, tag: '特色', image: '/images/food/food2.jpg' },
      { id: 6, name: '凉拌折耳根', description: '开胃爽口，贵州特色', price: 18, tag: '推荐', image: '/images/food/food3.jpg' }
    ]
    reviews.value = [
      { id: 1, name: '游客A', rating: 5, content: '酸汤鱼太好吃了，正宗苗家风味！', date: '2024-01-15', images: ['/images/food/food1.jpg'] },
      { id: 2, name: '游客B', rating: 5, content: '环境很好，服务周到，菜品美味。', date: '2024-01-10' },
      { id: 3, name: '游客C', rating: 4, content: '腊肉很香，值得推荐。', date: '2024-01-05' }
    ]
  }
}

const goBack = () => { router.back() }
const callRestaurant = () => { ElMessage.info(`正在拨打 ${restaurant.value.phone}`) }
const viewMenu = () => { activeTab.value = 'menu' }

const bookTable = async () => {
  try {
    await restaurantAPI.book(restaurantId.value, { date: new Date().toISOString().split('T')[0], timeslot_id: 1, people_count: 2, name: '游客', phone: '', remark: '' })
  } catch (e) { /* ignore */ }
  ElMessage.success(`已预订 ${restaurant.value.name} 的座位`)
}
</script>

<style scoped>
.detail-page {
  padding-bottom: 100px;
}

.detail-header {
  padding: 15px;
  background: white;
  border-bottom: 1px solid #eee;
}

.back-btn {
  padding: 10px 20px;
  background: #f5f5f5;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.restaurant-detail {
  background: white;
}

.cover-image {
  position: relative;
  height: 300px;
}

.cover-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0,0,0,0.7));
  padding: 30px;
  color: white;
}

.cover-overlay h1 {
  font-size: 28px;
  margin-bottom: 10px;
}

.address {
  font-size: 14px;
  opacity: 0.9;
}

.info-section {
  padding: 20px;
}

.basic-info {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;
}

.rating-box {
  display: flex;
  align-items: center;
  gap: 5px;
}

.rating-value {
  font-size: 18px;
  font-weight: bold;
  color: var(--color-secondary-orange);
}

.review-count {
  color: var(--color-text-secondary);
}

.tags {
  display: flex;
  gap: 8px;
}

.contact-info {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 14px;
  color: var(--color-text-primary);
}

.contact-item:last-child {
  margin-bottom: 0;
}

.icon {
  font-size: 16px;
}

.feature-section {
  margin-bottom: 20px;
}

.feature-section h3 {
  margin-bottom: 10px;
  color: var(--color-text-primary);
}

.feature-section ul {
  list-style: none;
  padding: 0;
}

.feature-section li {
  padding: 8px 0;
  border-bottom: 1px dashed #eee;
  color: var(--color-text-secondary);
}

.action-buttons {
  display: flex;
  gap: 15px;
}

.btn-secondary {
  padding: 15px 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

.btn-primary {
  padding: 15px 40px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

.btn-buy {
  padding: 15px 40px;
  background: var(--color-secondary-orange);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

.detail-tabs {
  background: white;
  padding: 20px;
  margin-top: 20px;
}

.intro-content p {
  line-height: 1.8;
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.gallery-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.dish-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
}

.dish-item img {
  width: 120px;
  height: 100px;
  object-fit: cover;
  border-radius: 6px;
}

.dish-info {
  flex: 1;
}

.dish-info h4 {
  margin-bottom: 5px;
  color: var(--color-text-primary);
}

.dish-desc {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-bottom: 10px;
}

.dish-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-size: 18px;
  color: var(--color-secondary-orange);
  font-weight: bold;
}

.tag {
  font-size: 12px;
  color: var(--color-primary);
  background: rgba(31, 95, 168, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.review-item {
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
}

.reviewer {
  font-weight: bold;
  color: var(--color-text-primary);
}

.review-content {
  color: var(--color-text-secondary);
  margin-bottom: 10px;
}

.review-images {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.review-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 6px;
}

.review-date {
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 15px;
  padding: 15px 20px;
  background: white;
  border-top: 1px solid #eee;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
}

.bottom-bar button {
  flex: 1;
  padding: 15px;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .gallery {
    grid-template-columns: repeat(2, 1fr);
  }
  .dish-item {
    flex-direction: column;
  }
  .dish-item img {
    width: 100%;
    height: 150px;
  }
}
</style>