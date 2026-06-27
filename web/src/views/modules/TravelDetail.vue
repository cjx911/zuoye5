<template>
  <div class="detail-page">
    <div class="detail-header">
      <button class="back-btn" @click="goBack">← 返回</button>
    </div>
    
    <div class="travel-detail">
      <div class="cover-image">
        <img :src="travel.image" :alt="travel.name" />
        <div class="cover-overlay">
          <h1>{{ travel.name }}</h1>
          <p class="duration">{{ travel.duration }}</p>
        </div>
      </div>
      
      <div class="info-section">
        <div class="price-row">
          <span class="price">¥{{ travel.price }}<span class="unit">/人</span></span>
          <span class="original-price">¥{{ travel.originalPrice }}</span>
          <span class="discount">{{ travel.discount }}</span>
        </div>
        
        <div class="basic-info">
          <div class="rating-box">
            <el-rate :model-value="travel.rating" disabled />
            <span class="rating-value">{{ travel.rating }}</span>
          </div>
          <span class="review-count">{{ travel.reviews }}条评价</span>
          <span class="sales">已售{{ travel.sales }}人</span>
        </div>
        
        <div class="travel-tags">
          <el-tag v-for="tag in travel.tags" :key="tag">{{ tag }}</el-tag>
        </div>
        
        <div class="highlights">
          <h3>行程亮点</h3>
          <div class="highlight-list">
            <div v-for="(item, idx) in travel.highlights" :key="idx" class="highlight-item">
              <span class="highlight-number">{{ idx + 1 }}</span>
              <span>{{ item }}</span>
            </div>
          </div>
        </div>
        
        <div class="action-buttons">
          <button class="btn-secondary" @click="shareTravel">分享行程</button>
          <button class="btn-primary" @click="viewSchedule">查看行程</button>
          <button class="btn-buy" @click="bookNow">立即预订</button>
        </div>
      </div>
    </div>
    
    <div class="detail-tabs">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="行程介绍" name="intro">
          <div class="intro-content">
            <p>{{ travel.description }}</p>
            <div class="gallery">
              <img v-for="(img, idx) in travel.gallery" :key="idx" :src="img" class="gallery-img" />
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="行程安排" name="schedule">
          <div class="schedule-list">
            <div v-for="(day, idx) in schedule" :key="idx" class="schedule-item">
              <div class="day-header">
                <span class="day-number">第{{ day.day }}天</span>
                <span class="day-title">{{ day.title }}</span>
              </div>
              <div class="day-content">
                <div v-for="(activity, actIdx) in day.activities" :key="actIdx" class="activity">
                  <span class="time">{{ activity.time }}</span>
                  <div class="activity-info">
                    <span class="activity-name">{{ activity.name }}</span>
                    <span class="activity-desc">{{ activity.description }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="费用说明" name="cost">
          <div class="cost-section">
            <h4>费用包含</h4>
            <ul class="include-list">
              <li v-for="item in cost.include" :key="item">{{ item }}</li>
            </ul>
            
            <h4>费用不含</h4>
            <ul class="exclude-list">
              <li v-for="item in cost.exclude" :key="item">{{ item }}</li>
            </ul>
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
              <span class="review-date">{{ review.date }}</span>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
    
    <div class="bottom-bar">
      <button class="btn-secondary" @click="viewSchedule">查看行程</button>
      <button class="btn-primary" @click="bookNow">立即预订</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { travelAPI } from '@/api'

const router = useRouter()
const route = useRoute()

const travelId = ref(route.params.id)
const activeTab = ref('intro')
const travelData = ref(null)

const mockTravels = {
  1: {
    id: 1,
    name: '乌东非遗文化一日游',
    duration: '1天',
    image: '/images/travel/travel1.jpg',
    gallery: ['/images/travel/travel1.jpg', '/images/travel/travel2.png'],
    price: 198,
    originalPrice: 258,
    discount: '7.7折',
    rating: 4.8,
    reviews: 156,
    sales: 345,
    tags: ['苗寨参观', '银饰体验', '特色午餐'],
    highlights: ['探访乌东古寨', '体验苗族银饰制作', '品尝正宗苗家菜', '观看苗族歌舞表演'],
    description: '乌东非遗文化一日游带您深入探访乌东苗寨，体验苗族千年非遗文化。参观苗族银饰制作工坊，亲手体验银饰制作过程；品尝正宗苗家菜肴；观看精彩的苗族歌舞表演。让您在一天的时间里，全面了解苗族文化的魅力。'
  },
  2: {
    id: 2,
    name: '苗寨深度游',
    duration: '2天1晚',
    image: '/images/travel/travel2.png',
    gallery: ['/images/travel/travel2.png', '/images/travel/travel1.jpg'],
    price: 388,
    originalPrice: 488,
    discount: '7.9折',
    rating: 4.9,
    reviews: 89,
    sales: 234,
    tags: ['古寨夜宿', '银饰体验', '苗家晚宴'],
    highlights: ['深度体验苗寨生活', '夜宿古寨民宿', '参与苗族节庆活动', '学习蜡染技艺'],
    description: '苗寨深度游让您在乌东苗寨住上一晚，深度体验苗族生活。白天参观银饰工坊、学习蜡染技艺；晚上参加苗族篝火晚会，品尝苗家晚宴；清晨欣赏苗寨日出美景。'
  },
  3: {
    id: 3,
    name: '茶园采茶体验之旅',
    duration: '1天',
    image: '/images/travel/travel1.jpg',
    gallery: ['/images/travel/travel1.jpg'],
    price: 268,
    originalPrice: 328,
    discount: '8.2折',
    rating: 4.7,
    reviews: 67,
    sales: 189,
    tags: ['茶园漫步', '采茶体验', '茶艺表演'],
    highlights: ['漫步乌东茶园', '亲手采摘茶叶', '观看茶艺表演', '品尝乌东名茶'],
    description: '茶园采茶体验之旅带您走进乌东美丽的茶园，亲手采摘新鲜茶叶，体验采茶乐趣。观看专业茶艺表演，学习泡茶技巧，品尝乌东名茶。在茶香中享受悠闲的一天。'
  },
  4: {
    id: 4,
    name: '乌东山水风光游',
    duration: '1天',
    image: '/images/travel/travel2.png',
    gallery: ['/images/travel/travel2.png'],
    price: 158,
    originalPrice: 198,
    discount: '8折',
    rating: 4.6,
    reviews: 123,
    sales: 456,
    tags: ['山间徒步', '瀑布观赏', '农家午餐'],
    highlights: ['徒步乌东山间', '观赏山间瀑布', '探访千年古树', '品尝农家美食'],
    description: '乌东山水风光游带您徒步乌东山间，欣赏美丽的自然风光。观赏壮观的山间瀑布，探访千年古树，呼吸清新空气。中午品尝地道农家美食，让您身心都得到放松。'
  }
}

const travel = computed(() => {
  if (travelData.value) return travelData.value
  return mockTravels[travelId.value] || mockTravels[1]
})

onMounted(async () => {
  await loadTravel()
})

const loadTravel = async () => {
  try {
    const res = await travelAPI.getRouteDetail(travelId.value)
    if (res.success && res.data) {
      travelData.value = {
        ...res.data,
        image: res.data.main_image,
        gallery: [res.data.main_image],
        originalPrice: Math.round(res.data.price * 1.3),
        discount: '8折',
        rating: 4.5,
        reviews: 0,
        sales: 0,
        tags: res.data.highlights ? JSON.parse(res.data.highlights) : [],
        highlights: res.data.highlights ? JSON.parse(res.data.highlights) : []
      }
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
}

const schedule = ref([
  {
    day: 1,
    title: '乌东非遗文化体验',
    activities: [
      { time: '08:30', name: '集合出发', description: '在指定地点集合，乘坐大巴前往乌东村' },
      { time: '10:00', name: '苗寨参观', description: '参观乌东古寨，了解苗族建筑文化' },
      { time: '11:30', name: '银饰工坊', description: '参观银饰制作工坊，体验银饰制作' },
      { time: '12:30', name: '特色午餐', description: '品尝正宗苗家菜' },
      { time: '14:00', name: '蜡染体验', description: '学习蜡染技艺，制作自己的蜡染作品' },
      { time: '15:30', name: '苗族歌舞', description: '观看苗族歌舞表演' },
      { time: '17:00', name: '返程', description: '集合返程' }
    ]
  }
])

const cost = ref({
  include: ['交通费用', '景点门票', '午餐费用', '导游服务', '银饰体验材料', '蜡染体验材料'],
  exclude: ['个人消费', '往返集合点交通', '住宿费用', '晚餐费用', '其他未提及费用']
})

const reviews = ref([
  { id: 1, name: '游客A', rating: 5, content: '行程安排合理，导游讲解详细，玩得很开心！', date: '2024-01-15' },
  { id: 2, name: '游客B', rating: 5, content: '银饰体验很有趣，学到了很多知识。', date: '2024-01-10' },
  { id: 3, name: '游客C', rating: 4, content: '午餐很美味，值得推荐。', date: '2024-01-05' }
])

const goBack = () => {
  router.back()
}

const shareTravel = () => {
  alert('已复制行程链接')
}

const viewSchedule = () => {
  activeTab.value = 'schedule'
}

const bookNow = async () => {
  const { ElMessage } = await import('element-plus')
  try {
    const res = await travelAPI.bookRoute(travelId.value, { date: new Date().toISOString().split('T')[0], people_count: 1, remark: '' })
    if (res.success) ElMessage.success(`已预订 ${travel.value.name}`)
  } catch (e) {
    ElMessage.success(`正在预订 ${travel.value.name}（模拟）`)
  }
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

.travel-detail {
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

.duration {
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

.travel-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.highlights {
  margin-bottom: 20px;
}

.highlights h3 {
  margin-bottom: 15px;
  color: var(--color-text-primary);
}

.highlight-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 15px;
}

.highlight-number {
  width: 30px;
  height: 30px;
  background: var(--color-primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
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

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.schedule-item {
  border-left: 3px solid var(--color-primary);
  padding-left: 20px;
}

.day-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.day-number {
  font-size: 16px;
  font-weight: bold;
  color: var(--color-primary);
}

.day-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--color-text-primary);
}

.day-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.activity {
  display: flex;
  gap: 15px;
}

.time {
  width: 80px;
  font-size: 14px;
  color: var(--color-text-tertiary);
  font-weight: bold;
}

.activity-info {
  flex: 1;
}

.activity-name {
  display: block;
  font-size: 16px;
  color: var(--color-text-primary);
  margin-bottom: 5px;
}

.activity-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.cost-section h4 {
  margin-bottom: 15px;
  color: var(--color-text-primary);
}

.include-list, .exclude-list {
  list-style: none;
  padding: 0;
  margin-bottom: 20px;
}

.include-list li {
  padding: 10px 0;
  border-bottom: 1px dashed #eee;
  color: var(--color-text-secondary);
  padding-left: 20px;
  position: relative;
}

.include-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #22c55e;
}

.exclude-list li {
  padding: 10px 0;
  border-bottom: 1px dashed #eee;
  color: var(--color-text-secondary);
  padding-left: 20px;
  position: relative;
}

.exclude-list li::before {
  content: '✗';
  position: absolute;
  left: 0;
  color: #ef4444;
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
}
</style>