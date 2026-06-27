<template>
  <view class="container">
    <view class="search-bar">
      <input v-model="keyword" placeholder="搜索游记" class="search-input" confirm-type="search" @confirm="search" />
    </view>
    
    <view class="post-list">
      <view v-for="post in posts" :key="post.id" class="post-card" @click="goDetail(post)">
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
          <image v-for="(img, idx) in post.images" :key="idx" :src="img" mode="aspectFill" :class="['post-img', { 'single': post.images.length === 1 }]" />
        </view>
        <view v-if="post.location" class="post-location">📍 {{ post.location }}</view>
        <view class="post-footer">
          <text class="post-stat" @click.stop="like(post)">❤️ {{ post.likes }}</text>
          <text class="post-stat">💬 {{ post.comments }}</text>
          <text class="post-stat">🔗 {{ post.shares }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const keyword = ref('')

const posts = ref([
  { id: 1, title: '乌东苗寨一日游', content: '太美了！这里的风景真的让人流连忘返，苗族同胞非常热情好客，一定要体验一下！', nickname: '张三', avatar: '', time: '2小时前', images: ['/images/banner/banner1.jpg'], location: '乌东苗寨', likes: 45, comments: 12, shares: 8 },
  { id: 2, title: '苗族银饰工艺探秘', content: '参观了银饰制作工坊，了解了苗族银饰的制作过程，真的很震撼！每一件都是艺术品。', nickname: '李四', avatar: '', time: '5小时前', images: ['/images/clothing/clothing1.jpg'], location: '乌东村', likes: 32, comments: 8, shares: 5 },
  { id: 3, title: '茶园采茶体验', content: '春天来乌东采茶真是太棒了！满山的茶树，空气清新，体验了采茶和制茶的全过程。', nickname: '王五', avatar: '', time: '1天前', images: ['/images/banner/banner3.jpg'], location: '乌东茶园', likes: 28, comments: 6, shares: 3 }
])

const search = () => {
  wx.showToast({ title: '搜索功能', icon: 'none' })
}

const goDetail = (post) => {
  wx.navigateTo({ url: `/pages/community/detail?id=${post.id}` })
}

const like = (post) => {
  post.likes++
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

.post-list {
  padding: 20rpx;
}

.post-card {
  background: white;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.post-header {
  display: flex;
  align-items: center;
  gap: 15rpx;
  margin-bottom: 15rpx;
}

.post-avatar {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  background: #DDD;
}

.post-author {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.post-time {
  font-size: 24rpx;
  color: #999;
}

.post-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.post-content {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-images {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
  margin: 15rpx 0;
}

.post-img {
  width: calc(33.33% - 7rpx);
  height: 200rpx;
  border-radius: 8rpx;
}

.post-img.single {
  width: 100%;
  height: 400rpx;
}

.post-location {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 15rpx;
}

.post-footer {
  display: flex;
  gap: 40rpx;
}

.post-stat {
  font-size: 26rpx;
  color: #999;
}
</style>