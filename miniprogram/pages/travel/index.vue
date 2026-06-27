<template>
  <view class="container">
    <view class="tabs">
      <view :class="['tab-item', { active: activeTab === 'routes' }]" @click="activeTab = 'routes'">
        <text>旅游线路</text>
      </view>
      <view :class="['tab-item', { active: activeTab === 'tickets' }]" @click="activeTab = 'tickets'">
        <text>景区门票</text>
      </view>
    </view>
    
    <view v-if="activeTab === 'routes'" class="route-list">
      <view v-for="route in routes" :key="route.id" class="route-card" @click="goDetail(route)">
        <image :src="route.image" mode="aspectFill" class="route-img" />
        <view class="route-info">
          <text class="route-name">{{ route.name }}</text>
          <view class="route-meta">
            <text class="route-duration">⏱️ {{ route.duration }}</text>
            <text class="route-difficulty">{{ route.difficulty }}</text>
          </view>
          <text class="route-desc">{{ route.description }}</text>
          <view class="route-highlights">
            <text v-for="(h, i) in route.highlights" :key="i">★ {{ h }}</text>
          </view>
          <view class="route-footer">
            <text class="route-price">¥{{ route.price }}起</text>
            <text class="route-sales">已售{{ route.sales }}人</text>
          </view>
        </view>
      </view>
    </view>
    
    <view v-else class="ticket-list">
      <view v-for="ticket in tickets" :key="ticket.id" class="ticket-card" @click="goDetail(ticket)">
        <view class="ticket-left">
          <text class="ticket-icon">🎫</text>
        </view>
        <view class="ticket-center">
          <text class="ticket-name">{{ ticket.name }}</text>
          <text class="ticket-desc">{{ ticket.description }}</text>
          <view class="ticket-meta">
            <text>{{ ticket.validity }}</text>
            <text>{{ ticket.stock }}张可用</text>
          </view>
        </view>
        <view class="ticket-right">
          <text class="ticket-price">¥{{ ticket.price }}</text>
          <text class="ticket-original" v-if="ticket.originalPrice">¥{{ ticket.originalPrice }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('routes')

const routes = ref([
  { id: 1, name: '乌东非遗文化一日游', duration: '1天', difficulty: '轻松', description: '探访苗寨古村，体验非遗手工艺', highlights: ['苗寨参观', '银饰体验', '特色午餐'], price: 198, sales: 345, image: '/images/travel/travel1.jpg' },
  { id: 2, name: '苗寨深度游', duration: '2天1晚', difficulty: '轻松', description: '深度体验苗族文化与生活', highlights: ['古寨夜游', '蜡染体验', '苗家晚宴'], price: 388, sales: 234, image: '/images/travel/travel2.png' },
  { id: 3, name: '茶园采茶体验之旅', duration: '1天', difficulty: '轻松', description: '漫步茶园，体验采茶制茶', highlights: ['茶园漫步', '采茶体验', '茶艺表演'], price: 268, sales: 189, image: '/images/banner/banner3.jpg' }
])

const tickets = ref([
  { id: 1, name: '乌东苗寨门票', description: '含苗寨观光车', validity: '有效期7天', stock: 500, price: 68, originalPrice: 88 },
  { id: 2, name: '非遗文化体验馆', description: '体验苗族银饰、蜡染工艺', validity: '有效期1天', stock: 200, price: 88 },
  { id: 3, name: '茶园观光门票', description: '参观乌东茶园，品茶观景', validity: '有效期1天', stock: 300, price: 48 }
])

const goDetail = (item) => {
  wx.navigateTo({ url: `/pages/travel/detail?id=${item.id}` })
}
</script>

<style scoped>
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

.route-list {
  padding: 20rpx;
}

.route-card {
  background: white;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
}

.route-img {
  width: 100%;
  height: 300rpx;
}

.route-info {
  padding: 20rpx;
}

.route-name {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.route-meta {
  display: flex;
  gap: 20rpx;
  margin: 10rpx 0;
}

.route-duration, .route-difficulty {
  font-size: 24rpx;
  color: #999;
}

.route-desc {
  font-size: 26rpx;
  color: #666;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.route-highlights {
  margin: 15rpx 0;
}

.route-highlights text {
  font-size: 24rpx;
  color: #E85D2F;
  display: block;
}

.route-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.route-price {
  font-size: 32rpx;
  font-weight: bold;
  color: #E85D2F;
}

.route-sales {
  font-size: 24rpx;
  color: #999;
}

.ticket-list {
  padding: 20rpx;
}

.ticket-card {
  display: flex;
  align-items: center;
  background: white;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.ticket-left {
  width: 80rpx;
  height: 80rpx;
  background: #1F5FA8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
}

.ticket-center {
  flex: 1;
  padding: 0 20rpx;
}

.ticket-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.ticket-desc {
  font-size: 24rpx;
  color: #999;
  margin: 8rpx 0;
}

.ticket-meta {
  font-size: 22rpx;
  color: #999;
}

.ticket-right {
  text-align: right;
}

.ticket-price {
  font-size: 36rpx;
  font-weight: bold;
  color: #E85D2F;
  display: block;
}

.ticket-original {
  font-size: 24rpx;
  color: #999;
  text-decoration: line-through;
}
</style>