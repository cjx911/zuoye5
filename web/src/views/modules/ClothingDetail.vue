<template>
  <div class="detail-page">
    <div class="detail-header">
      <button class="back-btn" @click="goBack">← 返回</button>
    </div>
    
    <div class="product-detail">
      <div class="image-section">
        <el-image :src="product.image" class="main-image" fit="contain" />
        <div class="thumbnails">
          <img v-for="(img, idx) in product.images" :key="idx" :src="img" class="thumbnail" @click="activeImage = idx" :class="{ active: activeImage === idx }" />
        </div>
      </div>
      
      <div class="info-section">
        <div class="price-tag">
          <span class="current-price">¥{{ product.price }}</span>
          <span class="original-price">¥{{ product.market_price }}</span>
        </div>
        
        <h1>{{ product.title }}</h1>
        <p class="subtitle">{{ product.subtitle }}</p>
        
        <div class="product-stats">
          <span class="stat-item">销量: {{ product.sales }}</span>
          <span class="stat-item">评价: {{ product.reviews }}</span>
          <span class="stat-item">收藏: {{ product.favorites }}</span>
        </div>
        
        <el-rate :model-value="product.rating" disabled show-score class="rating" />
        
        <div class="category-info">
          <span class="label">商品分类</span>
          <el-tag type="primary">{{ product.category }}</el-tag>
        </div>
        
        <div class="spec-options">
          <span class="label">规格选择</span>
          <div class="spec-list">
            <el-button 
              v-for="spec in product.specs" 
              :key="spec.name"
              :type="selectedSpec === spec.name ? 'primary' : 'default'"
              @click="selectedSpec = spec.name"
            >
              {{ spec.name }}
            </el-button>
          </div>
        </div>
        
        <div class="quantity-select">
          <span class="label">购买数量</span>
          <div class="quantity-control">
            <button class="qty-btn" @click="decreaseQty">-</button>
            <span class="qty-value">{{ quantity }}</span>
            <button class="qty-btn" @click="increaseQty">+</button>
          </div>
        </div>
        
        <div class="action-buttons">
          <button class="btn-secondary" @click="toggleFavorite">
            <span>{{ isFavorite ? '❤️' : '🤍' }}</span>
            {{ isFavorite ? '已收藏' : '收藏' }}
          </button>
          <button class="btn-primary" @click="addToCart">加入购物车</button>
          <button class="btn-buy" @click="buyNow">立即购买</button>
        </div>
      </div>
    </div>
    
    <div class="detail-tabs">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="商品详情" name="detail">
          <div class="detail-content">
            <h3>商品介绍</h3>
            <p>{{ product.description }}</p>
            <div class="detail-images">
              <img v-for="(img, idx) in product.detailImages" :key="idx" :src="img" class="detail-img" />
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="规格参数" name="specs">
          <div class="spec-table">
            <div v-for="(value, key) in product.specParams" :key="key" class="spec-row">
              <span class="spec-label">{{ key }}</span>
              <span class="spec-value">{{ value }}</span>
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
              <span class="review-date">{{ review.date }}</span>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
    
    <div class="bottom-bar">
      <div class="bottom-icons">
        <div class="icon-item" @click="goHome">🏠</div>
        <div class="icon-item" @click="goCart">🛒</div>
      </div>
      <div class="bottom-buttons">
        <button class="btn-cart" @click="addToCart">加入购物车</button>
        <button class="btn-buy-now" @click="buyNow">立即购买</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { productAPI, userAPI } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const productId = ref(route.params.id)
const activeImage = ref(0)
const selectedSpec = ref('')
const quantity = ref(1)
const isFavorite = ref(false)
const activeTab = ref('detail')
const productData = ref(null)
const reviews = ref([])

const mockProducts = {
  1: {
    id: 1,
    title: '苗族银饰项链',
    subtitle: '手工锻造，非遗传承',
    price: 368,
    market_price: 458,
    image: '/images/clothing/clothing1.jpg',
    images: ['/images/clothing/clothing1.jpg', '/images/clothing/clothing2.jpg', '/images/clothing/clothing3.jpg'],
    detailImages: ['/images/clothing/clothing1.jpg', '/images/clothing/clothing2.jpg'],
    sales: 156,
    reviews: 45,
    favorites: 89,
    rating: 4.9,
    category: '银饰',
    description: '苗族银饰项链采用传统手工锻造工艺，由当地银匠精心打造。每一件作品都蕴含着苗族千年的银饰文化传承，图案精美，工艺精湛。项链主体采用999纯银打造，配以精美的雕花装饰，彰显民族风情。',
    specs: [{ name: '长度45cm' }, { name: '长度50cm' }],
    specParams: {
      '材质': '999纯银',
      '重量': '约30g',
      '工艺': '手工锻造',
      '产地': '贵州乌东苗寨',
      '风格': '民族风'
    }
  },
  2: {
    id: 2,
    title: '苗族银饰耳环',
    subtitle: '精美雕花，传统工艺',
    price: 188,
    market_price: 238,
    image: '/images/clothing/clothing2.jpg',
    images: ['/images/clothing/clothing2.jpg', '/images/clothing/clothing1.jpg'],
    detailImages: ['/images/clothing/clothing2.jpg'],
    sales: 89,
    reviews: 32,
    favorites: 56,
    rating: 4.8,
    category: '银饰',
    description: '苗族银饰耳环，采用传统镂空雕刻工艺，造型独特，精美绝伦。耳环上雕刻着苗族传统图案，寓意吉祥美好。',
    specs: [{ name: '小号' }, { name: '中号' }, { name: '大号' }],
    specParams: {
      '材质': '999纯银',
      '重量': '约15g',
      '工艺': '镂空雕刻',
      '产地': '贵州乌东苗寨'
    }
  },
  3: {
    id: 3,
    title: '蓝印花布旗袍',
    subtitle: '传统印染，民族风情',
    price: 598,
    market_price: 698,
    image: '/images/clothing/clothing3.jpg',
    images: ['/images/clothing/clothing3.jpg', '/images/clothing/clothing4.jpg'],
    detailImages: ['/images/clothing/clothing3.jpg', '/images/clothing/clothing4.jpg'],
    sales: 67,
    reviews: 28,
    favorites: 78,
    rating: 4.9,
    category: '服饰',
    description: '蓝印花布旗袍采用传统蓝印工艺，图案典雅大方，尽显东方女性之美。面料舒适透气，做工精细，是您展现民族风情的绝佳选择。',
    specs: [{ name: 'S码' }, { name: 'M码' }, { name: 'L码' }, { name: 'XL码' }],
    specParams: {
      '面料': '纯棉',
      '工艺': '传统蓝印',
      '产地': '贵州乌东',
      '版型': '修身'
    }
  },
  4: {
    id: 4,
    title: '手工蜡染围巾',
    subtitle: '古法蜡染，图案精美',
    price: 188,
    market_price: 258,
    image: '/images/clothing/clothing4.jpg',
    images: ['/images/clothing/clothing4.jpg', '/images/clothing/clothing3.jpg'],
    detailImages: ['/images/clothing/clothing4.jpg'],
    sales: 123,
    reviews: 41,
    favorites: 67,
    rating: 4.7,
    category: '蜡染',
    description: '手工蜡染围巾采用古法蜡染工艺，每一条都是独一无二的艺术品。图案精美，色彩鲜艳，保暖舒适，是秋冬季节的时尚单品。',
    specs: [{ name: '180x30cm' }, { name: '200x35cm' }],
    specParams: {
      '面料': '纯棉',
      '工艺': '古法蜡染',
      '产地': '贵州乌东',
      '重量': '约80g'
    }
  },
  5: {
    id: 5,
    title: '苗族头饰银冠',
    subtitle: '银匠精心打造',
    price: 898,
    market_price: 1288,
    image: '/images/clothing/clothing1.jpg',
    images: ['/images/clothing/clothing1.jpg'],
    detailImages: ['/images/clothing/clothing1.jpg'],
    sales: 34,
    reviews: 12,
    favorites: 45,
    rating: 5.0,
    category: '银饰',
    description: '苗族头饰银冠是苗族妇女盛装的重要组成部分，由银匠精心打造，工艺精湛，华丽精美。',
    specs: [{ name: '标准款' }, { name: '豪华款' }],
    specParams: {
      '材质': '999纯银',
      '重量': '约200g',
      '工艺': '手工锻造',
      '产地': '贵州乌东苗寨'
    }
  },
  6: {
    id: 6,
    title: '刺绣手帕',
    subtitle: '手工刺绣，细腻精美',
    price: 98,
    market_price: 128,
    image: '/images/clothing/clothing2.jpg',
    images: ['/images/clothing/clothing2.jpg'],
    detailImages: ['/images/clothing/clothing2.jpg'],
    sales: 201,
    reviews: 56,
    favorites: 34,
    rating: 4.6,
    category: '刺绣',
    description: '手工刺绣手帕采用传统苗族刺绣工艺，图案细腻精美，小巧玲珑，是送礼佳品。',
    specs: [{ name: '方形25cm' }, { name: '方形30cm' }],
    specParams: {
      '面料': '丝绸',
      '工艺': '手工刺绣',
      '产地': '贵州乌东'
    }
  },
  7: {
    id: 7,
    title: '蜡染布艺包',
    subtitle: '实用美观，民族特色',
    price: 168,
    market_price: 198,
    image: '/images/clothing/clothing3.jpg',
    images: ['/images/clothing/clothing3.jpg'],
    detailImages: ['/images/clothing/clothing3.jpg'],
    sales: 145,
    reviews: 38,
    favorites: 52,
    rating: 4.8,
    category: '蜡染',
    description: '蜡染布艺包采用蜡染工艺制作，图案独特，实用美观，具有浓郁的民族特色。',
    specs: [{ name: '小号' }, { name: '中号' }],
    specParams: {
      '面料': '棉布',
      '工艺': '蜡染',
      '产地': '贵州乌东',
      '容量': '约5L'
    }
  },
  8: {
    id: 8,
    title: '苗族盛装套装',
    subtitle: '节日盛装，华丽精美',
    price: 1288,
    market_price: 1588,
    image: '/images/clothing/clothing4.jpg',
    images: ['/images/clothing/clothing4.jpg'],
    detailImages: ['/images/clothing/clothing4.jpg'],
    sales: 23,
    reviews: 8,
    favorites: 31,
    rating: 5.0,
    category: '服饰',
    description: '苗族盛装套装包含上衣、裙子、头饰等全套服饰，采用传统工艺制作，华丽精美，适合节日庆典穿着。',
    specs: [{ name: 'S码' }, { name: 'M码' }, { name: 'L码' }],
    specParams: {
      '面料': '棉麻混纺',
      '工艺': '刺绣+蜡染',
      '产地': '贵州乌东苗寨',
      '套装包含': '上衣、裙子、头饰'
    }
  }
}

const product = computed(() => {
  if (productData.value) return productData.value
  return mockProducts[productId.value] || mockProducts[1]
})

onMounted(async () => {
  await loadProduct()
  if (product.value.specs?.length > 0) {
    selectedSpec.value = product.value.specs[0].name
  }
})

const loadProduct = async () => {
  try {
    const res = await productAPI.getDetail(productId.value)
    if (res.success && res.data) {
      productData.value = {
        ...res.data,
        image: res.data.main_image,
        images: res.data.images || [res.data.main_image],
        detailImages: res.data.images || [res.data.main_image],
        specs: res.data.skus?.map(s => ({ name: s.sku_name })) || [],
        specParams: {
          '工艺': res.data.craft_intro || '非遗传承',
          '分类': res.data.shop_name || ''
        },
        category: '非遗商品',
        reviews: res.data.reviews?.length || 0,
        favorites: 0,
        description: res.data.description || '暂无详细介绍',
        sales: res.data.sales || 0,
        rating: 4.5,
        market_price: res.data.market_price || res.data.price
      }
      reviews.value = (res.data.reviews || []).map(r => ({
        id: r.id,
        name: r.nickname,
        rating: r.rating,
        content: r.content,
        date: r.created_at?.split('T')[0] || ''
      }))
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
}

const goBack = () => {
  router.back()
}

const goHome = () => {
  router.push('/')
}

const goCart = () => {
  router.push('/user')
}

const decreaseQty = () => {
  if (quantity.value > 1) quantity.value--
}

const increaseQty = () => {
  if (quantity.value < 10) quantity.value++
}

const toggleFavorite = async () => {
  isFavorite.value = !isFavorite.value
  try {
    if (isFavorite.value) {
      await userAPI.addFavorite({ item_type: 'product', item_id: product.value.id })
    }
  } catch (e) { /* ignore */ }
  ElMessage.success(isFavorite.value ? '已加入收藏' : '已取消收藏')
}

const addToCart = async () => {
  try {
    const { orderAPI } = await import('@/api')
    await orderAPI.addToCart({ product_id: product.value.id, quantity: quantity.value })
    ElMessage.success(`已将 ${product.value.title} x ${quantity.value} 加入购物车`)
  } catch (e) {
    ElMessage.success(`已将 ${product.value.title} x ${quantity.value} 加入购物车（模拟）`)
  }
}

const buyNow = () => {
  ElMessage.success(`正在下单：${product.value.title} x ${quantity.value}`)
}
</script>

<style scoped>
.detail-page {
  padding-bottom: 120px;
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

.product-detail {
  display: flex;
  gap: 30px;
  padding: 20px;
  background: white;
  margin-bottom: 20px;
}

.image-section {
  width: 500px;
}

.main-image {
  width: 100%;
  height: 400px;
  border-radius: 8px;
}

.thumbnails {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.thumbnail {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border: 2px solid transparent;
  border-radius: 6px;
  cursor: pointer;
}

.thumbnail.active {
  border-color: var(--color-primary);
}

.info-section {
  flex: 1;
}

.price-tag {
  margin-bottom: 20px;
}

.current-price {
  font-size: 32px;
  color: var(--color-secondary-orange);
  font-weight: bold;
}

.original-price {
  font-size: 18px;
  color: #999;
  text-decoration: line-through;
  margin-left: 15px;
}

.info-section h1 {
  font-size: 24px;
  color: var(--color-text-primary);
  margin-bottom: 10px;
}

.subtitle {
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}

.product-stats {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  font-size: 14px;
  color: var(--color-text-secondary);
}

.stat-item {
  display: flex;
  align-items: center;
}

.rating {
  margin-bottom: 20px;
}

.category-info, .spec-options, .quantity-select {
  margin-bottom: 20px;
}

.label {
  display: block;
  margin-bottom: 10px;
  font-size: 14px;
  color: var(--color-text-primary);
}

.spec-list {
  display: flex;
  gap: 10px;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 20px;
}

.qty-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 6px;
  font-size: 20px;
  cursor: pointer;
}

.qty-value {
  font-size: 18px;
  width: 50px;
  text-align: center;
}

.action-buttons {
  display: flex;
  gap: 15px;
  margin-top: 30px;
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
}

.detail-content h3 {
  margin-bottom: 20px;
  color: var(--color-text-primary);
}

.detail-content p {
  line-height: 1.8;
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}

.detail-images {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-img {
  width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 8px;
}

.spec-table {
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
}

.spec-row {
  display: flex;
  padding: 15px;
  border-bottom: 1px solid #eee;
}

.spec-row:last-child {
  border-bottom: none;
}

.spec-label {
  width: 120px;
  color: var(--color-text-tertiary);
}

.spec-value {
  flex: 1;
  color: var(--color-text-primary);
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
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  background: white;
  border-top: 1px solid #eee;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
}

.bottom-icons {
  display: flex;
  gap: 30px;
}

.icon-item {
  font-size: 28px;
  cursor: pointer;
}

.bottom-buttons {
  display: flex;
  gap: 15px;
}

.btn-cart {
  padding: 15px 30px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn-buy-now {
  padding: 15px 30px;
  background: var(--color-secondary-orange);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .product-detail {
    flex-direction: column;
  }
  .image-section {
    width: 100%;
  }
  .action-buttons {
    flex-wrap: wrap;
  }
}
</style>