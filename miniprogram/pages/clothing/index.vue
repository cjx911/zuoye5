<template>
  <view class="container">
    <view class="search-bar">
      <input v-model="keyword" placeholder="搜索服饰商品" class="search-input" confirm-type="search" @confirm="search" />
    </view>
    
    <scroll-view scroll-x class="category-scroll">
      <view class="category-list">
        <view 
          v-for="cat in categories" 
          :key="cat.id" 
          :class="['category-item', { active: selectedCategory === cat.id }]"
          @click="selectCategory(cat.id)"
        >
          <text>{{ cat.name }}</text>
        </view>
      </view>
    </scroll-view>
    
    <view class="product-grid">
      <view v-for="product in products" :key="product.id" class="product-card" @click="goDetail(product)">
        <image :src="product.image" mode="aspectFill" class="product-img" />
        <view class="product-info">
          <text class="product-name">{{ product.name }}</text>
          <text class="product-desc">{{ product.description }}</text>
          <view class="product-footer">
            <text class="product-price">¥{{ product.price }}</text>
            <text class="product-sales">已售{{ product.sales }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const keyword = ref('')
const selectedCategory = ref(null)

const categories = ref([
  { id: null, name: '全部' },
  { id: 1, name: '银饰' },
  { id: 2, name: '蜡染' },
  { id: 3, name: '刺绣' },
  { id: 4, name: '服装' },
  { id: 5, name: '配饰' }
])

const products = ref([
  { id: 1, name: '苗族银饰项链', description: '手工锻造，非遗传承', price: 368, sales: 156, image: '/images/clothing/clothing1.jpg' },
  { id: 2, name: '苗族蜡染长裙', description: '传统工艺，图案精美', price: 298, sales: 89, image: '/images/clothing/clothing2.png' },
  { id: 3, name: '苗族刺绣手包', description: '精美刺绣，工艺精湛', price: 168, sales: 67, image: '/images/clothing/clothing3.jpg' },
  { id: 4, name: '苗族盛装', description: '传统服饰，节日必备', price: 599, sales: 30, image: '/images/clothing/clothing1.jpg' },
  { id: 5, name: '银手镯', description: '纯银打造，精美大方', price: 158, sales: 65, image: '/images/clothing/clothing2.png' },
  { id: 6, name: '苗银戒指', description: '手工雕刻，独特设计', price: 68, sales: 45, image: '/images/clothing/clothing3.jpg' }
])

const selectCategory = (id) => {
  selectedCategory.value = id
}

const search = () => {
  wx.showToast({ title: '搜索功能', icon: 'none' })
}

const goDetail = (product) => {
  wx.navigateTo({ url: `/pages/clothing/detail?id=${product.id}` })
}
</script>

<style scoped>
.search-bar {
  padding: 20rpx;
  background: white;
}

.search-input {
  width: 100%;
  height: 70rpx;
  background: #F5F5F5;
  border-radius: 35rpx;
  padding: 0 30rpx;
  font-size: 28rpx;
}

.category-scroll {
  white-space: nowrap;
  background: white;
  padding: 20rpx 0;
}

.category-list {
  display: inline-flex;
  gap: 30rpx;
  padding: 0 20rpx;
}

.category-item {
  padding: 15rpx 30rpx;
  background: #F5F5F5;
  border-radius: 30rpx;
  font-size: 28rpx;
  color: #666;
}

.category-item.active {
  background: #1F5FA8;
  color: white;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  padding: 20rpx;
}

.product-card {
  background: white;
  border-radius: 12rpx;
  overflow: hidden;
}

.product-img {
  width: 100%;
  height: 300rpx;
}

.product-info {
  padding: 15rpx;
}

.product-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.product-desc {
  font-size: 24rpx;
  color: #999;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 8rpx 0;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 32rpx;
  font-weight: bold;
  color: #E85D2F;
}

.product-sales {
  font-size: 22rpx;
  color: #999;
}
</style>