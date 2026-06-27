<template>
  <view class="container">
    <swiper indicator-dots autoplay interval="3000" circular>
      <swiper-item v-for="banner in banners" :key="banner.id">
        <image :src="banner.image" mode="aspectFill" class="banner-img" />
      </swiper-item>
    </swiper>
    
    <view class="menu-grid">
      <view v-for="item in menuItems" :key="item.id" class="menu-item" @click="goTo(item.path)">
        <view class="menu-icon" :style="{ background: item.color }">
          <text>{{ item.icon }}</text>
        </view>
        <text class="menu-name">{{ item.name }}</text>
      </view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">热门推荐</text>
        <text class="section-more">更多 →</text>
      </view>
      <scroll-view scroll-x class="hot-scroll">
        <view class="hot-list">
          <view v-for="item in hotItems" :key="item.id" class="hot-item" @click="goDetail(item)">
            <image :src="item.image" mode="aspectFill" class="hot-img" />
            <view class="hot-info">
              <text class="hot-name">{{ item.name }}</text>
              <text class="hot-price">¥{{ item.price }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">最新游记</text>
        <text class="section-more">更多 →</text>
      </view>
      <view class="post-list">
        <view v-for="post in posts" :key="post.id" class="post-card" @click="goPost(post)">
          <view class="post-header">
            <image :src="post.avatar" class="post-avatar" />
            <view class="post-author">
              <text class="author-name">{{ post.nickname }}</text>
              <text class="post-time">{{ post.time }}</text>
            </view>
          </view>
          <text class="post-title">{{ post.title }}</text>
          <text class="post-content">{{ post.content }}</text>
          <view class="post-images" v-if="post.images.length">
            <image v-for="(img, idx) in post.images" :key="idx" :src="img" mode="aspectFill" class="post-img" />
          </view>
          <view class="post-footer">
            <text class="post-stat">❤️ {{ post.likes }}</text>
            <text class="post-stat">💬 {{ post.comments }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const banners = ref([
  { id: 1, image: '/images/banner/banner1.jpg' },
  { id: 2, image: '/images/banner/banner2.jpg' },
  { id: 3, image: '/images/banner/banner3.jpg' }
])

const menuItems = ref([
  { id: 1, name: '衣', icon: '👕', color: '#1F5FA8', path: '/pages/clothing/index' },
  { id: 2, name: '食', icon: '🍲', color: '#E85D2F', path: '/pages/food/index' },
  { id: 3, name: '住', icon: '🏠', color: '#6B8E3D', path: '/pages/hotel/index' },
  { id: 4, name: '行', icon: '🚌', color: '#C23A3A', path: '/pages/travel/index' },
  { id: 5, name: '社区', icon: '👥', color: '#9B59B6', path: '/pages/community/index' },
  { id: 6, name: '我的', icon: '👤', color: '#3498DB', path: '/pages/user/index' }
])

const hotItems = ref([
  { id: 1, name: '苗家银饰项链', price: 368, image: '/images/clothing/clothing1.jpg' },
  { id: 2, name: '古韵苗寨民宿', price: 388, image: '/images/hotel/hotel1.jpg' },
  { id: 3, name: '乌东茶叶', price: 128, image: '/images/food/food1.jpg' },
  { id: 4, name: '乌东非遗文化一日游', price: 198, image: '/images/travel/travel1.jpg' }
])

const posts = ref([
  { id: 1, title: '乌东苗寨一日游', content: '太美了！这里的风景真的让人流连忘返...', nickname: '张三', avatar: '', time: '2小时前', images: ['/images/banner/banner1.jpg'], likes: 45, comments: 12 },
  { id: 2, title: '苗族银饰工艺探秘', content: '参观了银饰制作工坊，真的很震撼！', nickname: '李四', avatar: '', time: '5小时前', images: ['/images/clothing/clothing1.jpg'], likes: 32, comments: 8 }
])

const goTo = (path) => {
  wx.switchTab({ url: path })
}

const goDetail = (item) => {
  wx.navigateTo({ url: `/pages/clothing/detail?id=${item.id}` })
}

const goPost = (post) => {
  wx.navigateTo({ url: `/pages/community/detail?id=${post.id}` })
}
</script>

<style scoped>
.banner-img {
  width: 100%;
  height: 300rpx;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  padding: 30rpx 0;
  background: white;
  margin-bottom: 20rpx;
}

.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.menu-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
  margin-bottom: 10rpx;
}

.menu-name {
  font-size: 22rpx;
  color: #333;
}

.section {
  background: white;
  margin-bottom: 20rpx;
  padding: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.section-more {
  font-size: 26rpx;
  color: #999;
}

.hot-scroll {
  white-space: nowrap;
}

.hot-list {
  display: inline-flex;
  gap: 20rpx;
}

.hot-item {
  width: 200rpx;
  display: inline-block;
}

.hot-img {
  width: 200rpx;
  height: 200rpx;
  border-radius: 12rpx;
}

.hot-info {
  margin-top: 10rpx;
}

.hot-name {
  font-size: 26rpx;
  color: #333;
  display: block;
}

.hot-price {
  font-size: 30rpx;
  font-weight: bold;
  color: #E85D2F;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.post-card {
  padding: 20rpx;
  background: #F9F9F9;
  border-radius: 12rpx;
}

.post-header {
  display: flex;
  align-items: center;
  gap: 15rpx;
  margin-bottom: 15rpx;
}

.post-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background: #DDD;
}

.post-author {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.post-time {
  font-size: 22rpx;
  color: #999;
}

.post-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.post-content {
  font-size: 26rpx;
  color: #666;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-images {
  display: flex;
  gap: 10rpx;
  margin-top: 15rpx;
}

.post-img {
  width: 150rpx;
  height: 150rpx;
  border-radius: 8rpx;
}

.post-footer {
  display: flex;
  gap: 30rpx;
  margin-top: 15rpx;
}

.post-stat {
  font-size: 24rpx;
  color: #999;
}
</style>