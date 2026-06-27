<template>
  <div class="clothing-page">
    <div class="page-header">
      <h1>非遗商品 - 苗族手工艺品</h1>
      <p>银饰锻造、蜡染刺绣、苗族服饰等非遗传承</p>
    </div>
    
    <!-- 分类筛选 -->
    <div class="filter-bar">
      <div class="categories">
        <el-tag 
          v-for="cat in categories" 
          :key="cat.id"
          :type="selectedCategory === cat.id ? 'primary' : 'info'"
          @click="selectCategory(cat.id)"
        >
          {{ cat.name }}
        </el-tag>
      </div>
      
      <div class="sort-options">
        <el-radio-group v-model="sortBy" @change="loadProducts">
          <el-radio-button label="default">综合排序</el-radio-button>
          <el-radio-button label="price_asc">价格升序</el-radio-button>
          <el-radio-button label="price_desc">价格降序</el-radio-button>
          <el-radio-button label="sales">销量优先</el-radio-button>
        </el-radio-group>
      </div>
    </div>
    
    <!-- 商品列表 -->
    <div class="product-grid">
      <div 
        v-for="product in products" 
        :key="product.id" 
        class="product-card card"
        @click="goToDetail(product.id)"
      >
        <img :src="product.image || product.main_image" :alt="product.title">
        <h3>{{ product.title }}</h3>
        <p class="subtitle">{{ product.subtitle }}</p>
        <div class="price-row">
          <span class="price">¥{{ product.price }}</span>
          <span class="market-price">¥{{ product.market_price }}</span>
        </div>
        <div class="stats">
          <span>销量: {{ product.sales }}</span>
          <el-rate :model-value="product.rating" disabled show-score />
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
        @current-change="loadProducts"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { productAPI } from '@/api'

const router = useRouter()

const categories = ref([
  { id: null, name: '全部' },
  { id: 1, name: '银饰' },
  { id: 2, name: '刺绣' },
  { id: 3, name: '蜡染' },
  { id: 4, name: '服饰' }
])
const products = ref([])
const selectedCategory = ref(null)
const sortBy = ref('default')
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)
const loading = ref(false)

const mockProducts = [
  { id: 1, title: '苗族银饰项链', subtitle: '手工锻造，非遗传承', price: 368, market_price: 458, main_image: '/images/clothing/clothing1.jpg', sales: 156, rating: 4.9 },
  { id: 2, title: '苗族银饰耳环', subtitle: '精美雕花，传统工艺', price: 188, market_price: 238, main_image: '/images/clothing/clothing2.jpg', sales: 89, rating: 4.8 },
  { id: 3, title: '蓝印花布旗袍', subtitle: '传统印染，民族风情', price: 598, market_price: 698, main_image: '/images/clothing/clothing3.jpg', sales: 67, rating: 4.9 },
  { id: 4, title: '手工蜡染围巾', subtitle: '古法蜡染，图案精美', price: 188, market_price: 258, main_image: '/images/clothing/clothing4.jpg', sales: 123, rating: 4.7 },
  { id: 5, title: '苗族头饰银冠', subtitle: '银匠精心打造', price: 898, market_price: 1288, main_image: '/images/clothing/clothing1.jpg', sales: 34, rating: 5.0 },
  { id: 6, title: '刺绣手帕', subtitle: '手工刺绣，细腻精美', price: 98, market_price: 128, main_image: '/images/clothing/clothing2.jpg', sales: 201, rating: 4.6 },
  { id: 7, title: '蜡染布艺包', subtitle: '实用美观，民族特色', price: 168, market_price: 198, main_image: '/images/clothing/clothing3.jpg', sales: 145, rating: 4.8 },
  { id: 8, title: '苗族盛装套装', subtitle: '节日盛装，华丽精美', price: 1288, market_price: 1588, main_image: '/images/clothing/clothing4.jpg', sales: 23, rating: 5.0 }
]

onMounted(async () => {
  await loadProducts()
})

const loadProducts = async () => {
  loading.value = true
  try {
    const res = await productAPI.getList({
      category_id: selectedCategory.value || undefined,
      sort: sortBy.value !== 'default' ? sortBy.value : undefined,
      page: currentPage.value,
      limit: pageSize.value
    })
    if (res.success && res.data.length > 0) {
      products.value = res.data.map(p => ({
        ...p,
        image: p.main_image,
        rating: 4.5
      }))
      total.value = res.pagination?.total || res.data.length
      loading.value = false
      return
    }
  } catch (e) {
    console.log('API不可用，使用模拟数据')
  }

  // 使用模拟数据作为后备
  let filtered = [...mockProducts]
  if (selectedCategory.value) {
    filtered = filtered.filter(p => p.id % 4 === selectedCategory.value % 4 || selectedCategory.value === null)
  }
  if (sortBy.value === 'price_asc') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price_desc') {
    filtered.sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'sales') {
    filtered.sort((a, b) => b.sales - a.sales)
  }
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  products.value = filtered.slice(start, end)
  total.value = filtered.length
  loading.value = false
}

const selectCategory = (id) => {
  selectedCategory.value = id
  currentPage.value = 1
  loadProducts()
}

const goToDetail = (id) => {
  router.push(`/clothing/detail/${id}`)
}
</script>

<style scoped>
.clothing-page {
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

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding: 15px;
  background: white;
  border-radius: 8px;
}

.categories {
  display: flex;
  gap: 10px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.product-card {
  cursor: pointer;
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
}

.product-card h3 {
  color: var(--color-text-primary);
  margin: 10px 0;
}

.product-card .subtitle {
  color: var(--color-text-secondary);
  font-size: 12px;
}

.price-row {
  margin: 10px 0;
}

.price {
  color: var(--color-secondary-orange);
  font-size: 18px;
  font-weight: bold;
}

.market-price {
  color: var(--color-text-tertiary);
  font-size: 14px;
  margin-left: 10px;
  text-decoration: line-through;
}

.stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--color-text-secondary);
}

.pagination {
  margin-top: 30px;
  text-align: center;
}

@media (max-width: 1200px) {
  .product-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 768px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); }
  .filter-bar { flex-direction: column; gap: 20px; }
}
</style>