<template>
  <div class="detail-page">
    <div class="detail-header">
      <button class="back-btn" @click="goBack">← 返回</button>
    </div>
    
    <div class="hotel-detail">
      <div class="cover-image">
        <img :src="hotel.image" :alt="hotel.name" />
        <div class="cover-overlay">
          <h1>{{ hotel.name }}</h1>
          <p class="location">{{ hotel.location }}</p>
        </div>
      </div>
      
      <div class="info-section">
        <div class="price-row">
          <span class="price">¥{{ hotel.price }}<span class="unit">/晚</span></span>
          <span class="original-price">¥{{ hotel.originalPrice }}</span>
          <span class="discount">{{ hotel.discount }}</span>
        </div>
        
        <div class="basic-info">
          <div class="rating-box">
            <el-rate :model-value="hotel.rating" disabled />
            <span class="rating-value">{{ hotel.rating }}</span>
          </div>
          <span class="review-count">{{ hotel.reviews }}条评价</span>
          <span class="sales">已售{{ hotel.sales }}</span>
        </div>
        
        <div class="hotel-tags">
          <el-tag v-for="tag in hotel.tags" :key="tag">{{ tag }}</el-tag>
        </div>
        
        <div class="facilities">
          <h3>配套设施</h3>
          <div class="facility-grid">
            <div v-for="facility in hotel.facilities" :key="facility.name" class="facility-item">
              <span class="facility-icon">{{ facility.icon }}</span>
              <span>{{ facility.name }}</span>
            </div>
          </div>
        </div>
        
        <div class="action-buttons">
          <button class="btn-secondary" @click="viewMap">查看地图</button>
          <button class="btn-primary" @click="checkAvailability">查询空房</button>
          <button class="btn-buy" @click="bookNow">立即预订</button>
        </div>
      </div>
    </div>
    
    <div class="detail-tabs">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="酒店介绍" name="intro">
          <div class="intro-content">
            <p>{{ hotel.description }}</p>
            <div class="gallery">
              <img v-for="(img, idx) in hotel.gallery" :key="idx" :src="img" class="gallery-img" />
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="房型介绍" name="rooms">
          <div class="room-list">
            <div v-for="room in rooms" :key="room.id" class="room-item">
              <img :src="room.image" :alt="room.name" />
              <div class="room-info">
                <h4>{{ room.name }}</h4>
                <p class="room-desc">{{ room.description }}</p>
                <div class="room-specs">
                  <span>{{ room.area }}m²</span>
                  <span>{{ room.bed }}</span>
                  <span>{{ room.capacity }}人</span>
                </div>
                <div class="room-footer">
                  <span class="price">¥{{ room.price }}<span class="unit">/晚</span></span>
                  <button class="btn-book" @click="bookRoom(room)">预订</button>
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
                <span class="room-type">{{ review.room }}</span>
                <el-rate :model-value="review.rating" disabled />
              </div>
              <p class="review-content">{{ review.content }}</p>
              <span class="review-date">{{ review.date }}</span>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
    
    <div class="bottom-bar">
      <button class="btn-secondary" @click="checkAvailability">查询空房</button>
      <button class="btn-primary" @click="bookNow">立即预订</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { hotelAPI } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const hotelId = ref(route.params.id)
const activeTab = ref('intro')
const hotelData = ref(null)
const rooms = ref([])
const reviews = ref([])

const mockHotels = {
  1: {
    id: 1,
    name: '古韵苗寨民宿',
    location: '乌东村古寨16号',
    image: '/images/hotel/hotel1.jpg',
    gallery: ['/images/hotel/hotel1.jpg', '/images/hotel/hotel2.jpg', '/images/hotel/hotel3.jpg'],
    price: 388,
    originalPrice: 488,
    discount: '8折',
    rating: 4.8,
    reviews: 234,
    sales: 458,
    tags: ['免费WiFi', '热水', '早餐', '观景阳台'],
    facilities: [
      { name: '免费WiFi', icon: '📶' },
      { name: '24小时热水', icon: '♨️' },
      { name: '早餐服务', icon: '🍳' },
      { name: '观景阳台', icon: '🏞️' },
      { name: '停车场', icon: '🚗' },
      { name: '行李寄存', icon: '🧳' },
      { name: '旅游咨询', icon: '🗺️' },
      { name: '洗衣服务', icon: '🧺' }
    ],
    description: '古韵苗寨民宿坐落于乌东村古寨核心区域，百年古寨，宁静致远。民宿保留了苗族传统建筑风格，木质结构，吊脚楼设计，让您体验地道的苗家生活。房间宽敞明亮，设施齐全，是您游览乌东的理想下榻之所。'
  },
  2: {
    id: 2,
    name: '竹林雅居',
    location: '乌东村竹林深处',
    image: '/images/hotel/hotel2.jpg',
    gallery: ['/images/hotel/hotel2.jpg'],
    price: 458,
    originalPrice: 558,
    discount: '8.2折',
    rating: 4.7,
    reviews: 189,
    sales: 326,
    tags: ['免费WiFi', '空调', '热水', '早餐', '停车场'],
    facilities: [
      { name: '免费WiFi', icon: '📶' },
      { name: '空调', icon: '❄️' },
      { name: '24小时热水', icon: '♨️' },
      { name: '早餐服务', icon: '🍳' },
      { name: '停车场', icon: '🚗' },
      { name: '茶室', icon: '🍵' }
    ],
    description: '竹林雅居位于乌东村竹林深处，环境清幽雅致。民宿被竹林环绕，空气清新，是远离城市喧嚣的绝佳去处。房间设计简约现代，融合了苗族元素，让您在享受现代舒适的同时感受民族文化。'
  },
  3: {
    id: 3,
    name: '山水人家',
    location: '乌东村溪边',
    image: '/images/hotel/hotel3.jpg',
    gallery: ['/images/hotel/hotel3.jpg', '/images/hotel/hotel1.jpg'],
    price: 528,
    originalPrice: 628,
    discount: '8.4折',
    rating: 4.9,
    reviews: 156,
    sales: 268,
    tags: ['免费WiFi', '空调', '热水', '早餐', '停车场', '观景台'],
    facilities: [
      { name: '免费WiFi', icon: '📶' },
      { name: '空调', icon: '❄️' },
      { name: '24小时热水', icon: '♨️' },
      { name: '早餐服务', icon: '🍳' },
      { name: '停车场', icon: '🚗' },
      { name: '观景台', icon: '🌄' },
      { name: '烧烤区', icon: '🔥' }
    ],
    description: '山水人家坐落于乌东村溪边，依山傍水，风景如画。民宿拥有绝佳的观景位置，可以欣赏到乌东美丽的山水风光。房间视野开阔，推窗见景，让您沉浸在大自然的怀抱中。'
  },
  4: {
    id: 4,
    name: '云端客栈',
    location: '乌东村山顶',
    image: '/images/hotel/hotel1.jpg',
    gallery: ['/images/hotel/hotel1.jpg'],
    price: 428,
    originalPrice: 528,
    discount: '8.1折',
    rating: 4.8,
    reviews: 123,
    sales: 215,
    tags: ['免费WiFi', '空调', '热水', '早餐'],
    facilities: [
      { name: '免费WiFi', icon: '📶' },
      { name: '空调', icon: '❄️' },
      { name: '24小时热水', icon: '♨️' },
      { name: '早餐服务', icon: '🍳' },
      { name: '观星台', icon: '⭐' }
    ],
    description: '云端客栈位于乌东村山顶，云雾缭绕，如梦似幻。在这里，您可以俯瞰整个乌东村的美景，夜晚还能欣赏到璀璨的星空。客栈设施温馨舒适，是摄影爱好者和浪漫情侣的首选。'
  }
}

const hotel = computed(() => {
  if (hotelData.value) return hotelData.value
  return mockHotels[hotelId.value] || mockHotels[1]
})

onMounted(async () => {
  await loadHotel()
})

const loadHotel = async () => {
  try {
    const res = await hotelAPI.getDetail(hotelId.value)
    if (res.success && res.data) {
      const h = res.data
      hotelData.value = {
        ...h,
        image: h.main_image,
        location: h.address,
        gallery: [h.main_image],
        originalPrice: Math.round(h.price * 1.2),
        discount: '8折',
        reviews: h.reviews?.length || 0,
        sales: 0,
        tags: h.facility_tags ? JSON.parse(h.facility_tags) : [],
        facilities: (h.facility_tags ? JSON.parse(h.facility_tags) : []).map(f => ({ name: f, icon: '✓' })),
        description: h.description || '暂无详细介绍'
      }
      rooms.value = (h.rooms || []).map(r => ({
        ...r,
        image: h.main_image,
        description: `${r.bed_type || '标准床'}, 适合${r.capacity || 2}人入住`,
        area: r.area || 25,
        bed: r.bed_type || '1.8m大床',
        capacity: r.capacity || 2
      }))
      reviews.value = (h.reviews || []).map(r => ({
        id: r.id,
        name: r.nickname,
        room: '房型',
        rating: r.rating,
        content: r.content,
        date: r.created_at?.split('T')[0] || ''
      }))
      return
    }
  } catch (e) {
    console.log('API不可用，使用模拟数据')
    rooms.value = [
      { id: 1, name: '标准间', description: '两张单人床，适合双人入住', area: 25, bed: '1.2m双床', capacity: 2, price: 388, image: '/images/hotel/hotel1.jpg' },
      { id: 2, name: '大床房', description: '一张双人床，温馨舒适', area: 30, bed: '1.8m大床', capacity: 2, price: 428, image: '/images/hotel/hotel2.jpg' },
      { id: 3, name: '家庭房', description: '一张大床+一张单人床，适合家庭入住', area: 45, bed: '1.8m+1.2m', capacity: 3, price: 528, image: '/images/hotel/hotel3.jpg' },
      { id: 4, name: '观景套房', description: '独立观景阳台，俯瞰美景', area: 60, bed: '2.0m大床', capacity: 2, price: 688, image: '/images/hotel/hotel1.jpg' }
    ]
    reviews.value = [
      { id: 1, name: '游客A', room: '标准间', rating: 5, content: '环境很好，服务周到，早餐也很丰富。', date: '2024-01-15' },
      { id: 2, name: '游客B', room: '大床房', rating: 5, content: '房间很干净，风景很美，下次还会再来。', date: '2024-01-10' },
      { id: 3, name: '游客C', room: '家庭房', rating: 4, content: '性价比很高，适合家庭出游。', date: '2024-01-05' }
    ]
  }
}

const goBack = () => { router.back() }
const viewMap = () => { ElMessage.info(`正在查看 ${hotel.value.name} 的位置`) }
const checkAvailability = () => { activeTab.value = 'rooms' }

const bookNow = async () => {
  try {
    await hotelAPI.book(hotelId.value, { room_id: rooms.value[0].id, check_in: new Date().toISOString().split('T')[0], check_out: new Date(Date.now() + 86400000).toISOString().split('T')[0], guest_name: '游客', guest_phone: '', remark: '' })
  } catch (e) { /* ignore */ }
  ElMessage.success(`正在预订 ${hotel.value.name}`)
}

const bookRoom = async (room) => {
  try {
    await hotelAPI.book(hotelId.value, { room_id: room.id, check_in: new Date().toISOString().split('T')[0], check_out: new Date(Date.now() + 86400000).toISOString().split('T')[0], guest_name: '游客', guest_phone: '', remark: '' })
  } catch (e) { /* ignore */ }
  ElMessage.success(`已预订 ${room.name}，价格 ¥${room.price}/晚`)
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

.hotel-detail {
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

.location {
  font-size: 14px;
  opacity: 0.9;
}

.info-section {
  padding: 20px;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 20px;
}

.price {
  font-size: 32px;
  color: var(--color-secondary-orange);
  font-weight: bold;
}

.unit {
  font-size: 16px;
}

.original-price {
  font-size: 16px;
  color: #999;
  text-decoration: line-through;
}

.discount {
  font-size: 14px;
  color: white;
  background: #ef4444;
  padding: 2px 8px;
  border-radius: 4px;
}

.basic-info {
  display: flex;
  align-items: center;
  gap: 20px;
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

.review-count, .sales {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.hotel-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.facilities {
  margin-bottom: 20px;
}

.facilities h3 {
  margin-bottom: 15px;
  color: var(--color-text-primary);
}

.facility-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.facility-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--color-text-secondary);
}

.facility-icon {
  font-size: 24px;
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

.room-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.room-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
}

.room-item img {
  width: 150px;
  height: 120px;
  object-fit: cover;
  border-radius: 6px;
}

.room-info {
  flex: 1;
}

.room-info h4 {
  margin-bottom: 5px;
  color: var(--color-text-primary);
}

.room-desc {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-bottom: 10px;
}

.room-specs {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: var(--color-text-tertiary);
  margin-bottom: 10px;
}

.room-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.room-footer .price {
  font-size: 20px;
}

.btn-book {
  padding: 8px 20px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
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
  gap: 10px;
  margin-bottom: 10px;
}

.reviewer {
  font-weight: bold;
  color: var(--color-text-primary);
}

.room-type {
  font-size: 12px;
  color: var(--color-primary);
  background: rgba(31, 95, 168, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
}

.review-content {
  color: var(--color-text-secondary);
  margin-bottom: 10px;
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
  .facility-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .room-item {
    flex-direction: column;
  }
  .room-item img {
    width: 100%;
    height: 150px;
  }
}
</style>