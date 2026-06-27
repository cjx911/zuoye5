<template>
  <view class="container">
    <view class="search-bar">
      <input v-model="keyword" placeholder="搜索美食餐厅" class="search-input" confirm-type="search" @confirm="search" />
    </view>
    
    <view class="tabs">
      <view :class="['tab-item', { active: activeTab === 'restaurant' }]" @click="activeTab = 'restaurant'">
        <text>餐厅</text>
      </view>
      <view :class="['tab-item', { active: activeTab === 'farm' }]" @click="activeTab = 'farm'">
        <text>农产品</text>
      </view>
    </view>
    
    <view v-if="activeTab === 'restaurant'" class="restaurant-list">
      <view v-for="item in restaurants" :key="item.id" class="restaurant-card" @click="goDetail(item)">
        <image :src="item.image" mode="aspectFill" class="card-img" />
        <view class="card-info">
          <view class="card-header">
            <text class="card-name">{{ item.name }}</text>
            <text class="card-rating">⭐ {{ item.rating }}</text>
          </view>
          <text class="card-address">{{ item.address }}</text>
          <text class="card-desc">{{ item.description }}</text>
          <view class="card-footer">
            <text class="card-price">¥{{ item.price }}起</text>
          </view>
        </view>
      </view>
    </view>
    
    <view v-else class="farm-grid">
      <view v-for="item in farmProducts" :key="item.id" class="farm-card" @click="goDetail(item)">
        <image :src="item.image" mode="aspectFill" class="farm-img" />
        <view class="farm-info">
          <text class="farm-name">{{ item.name }}</text>
          <text class="farm-origin">产地: {{ item.origin }}</text>
          <view class="farm-footer">
            <text class="farm-price">¥{{ item.price }}</text>
            <text class="farm-spec">{{ item.spec }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const keyword = ref('')
const activeTab = ref('restaurant')

const restaurants = ref([
  { id: 1, name: '乌东老字号餐厅', rating: 4.8, address: '乌东村老街128号', description: '正宗苗家菜，老字号特色', price: 88, image: '/images/food/food1.jpg' },
  { id: 2, name: '苗家土菜馆', rating: 4.6, address: '乌东村田园路88号', description: '农家菜，原生态实惠', price: 68, image: '/images/food/food2.jpg' },
  { id: 3, name: '茶香居', rating: 4.9, address: '乌东村茶园路66号', description: '茶餐，精致环境优美', price: 128, image: '/images/food/food3.jpg' }
])

const farmProducts = ref([
  { id: 1, name: '乌东茶叶', origin: '乌东村茶园', price: 128, spec: '500g', image: '/images/food/food1.jpg' },
  { id: 2, name: '农家腊肉', origin: '乌东村农家', price: 88, spec: '1kg', image: '/images/food/food2.jpg' },
  { id: 3, name: '野生蜂蜜', origin: '乌东山林', price: 158, spec: '500g', image: '/images/food/food3.jpg' },
  { id: 4, name: '苗家米酒', origin: '乌东村', price: 68, spec: '500ml', image: '/images/food/food1.jpg' }
])

const search = () => {
  wx.showToast({ title: '搜索功能', icon: 'none' })
}

const goDetail = (item) => {
  wx.navigateTo({ url: `/pages/food/detail?id=${item.id}` })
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

.tabs {
  display: flex;
  background: white;
  padding: 0 20rpx;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 20rpx 0;
  font-size: 30rpx;
  color: #666;
  border-bottom: 4rpx solid transparent;
}

.tab-item.active {
  color: #1F5FA8;
  border-bottom-color: #1F5FA8;
}

.restaurant-list {
  padding: 20rpx;
}

.restaurant-card {
  display: flex;
  background: white;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
}

.card-img {
  width: 250rpx;
  height: 200rpx;
}

.card-info {
  flex: 1;
  padding: 15rpx;
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.card-rating {
  font-size: 24rpx;
  color: #F4A460;
}

.card-address {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}

.card-desc {
  font-size: 26rpx;
  color: #666;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 8rpx;
}

.card-footer {
  margin-top: 10rpx;
}

.card-price {
  font-size: 30rpx;
  font-weight: bold;
  color: #E85D2F;
}

.farm-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  padding: 20rpx;
}

.farm-card {
  background: white;
  border-radius: 12rpx;
  overflow: hidden;
}

.farm-img {
  width: 100%;
  height: 250rpx;
}

.farm-info {
  padding: 15rpx;
}

.farm-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.farm-origin {
  font-size: 24rpx;
  color: #999;
  margin: 8rpx 0;
}

.farm-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.farm-price {
  font-size: 32rpx;
  font-weight: bold;
  color: #E85D2F;
}

.farm-spec {
  font-size: 22rpx;
  color: #999;
}
</style>