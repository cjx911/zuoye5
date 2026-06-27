<template>
  <view class="container">
    <view class="user-header">
      <view class="user-info">
        <image :src="user.avatar" class="user-avatar" />
        <view class="user-detail">
          <text class="user-name">{{ user.nickname || '未登录' }}</text>
          <text class="user-phone">{{ user.phone || '请登录' }}</text>
        </view>
      </view>
      <view v-if="!user.nickname" class="login-btn" @click="goLogin">
        <text>登录</text>
      </view>
    </view>
    
    <view class="menu-section">
      <view class="menu-title">我的服务</view>
      <view class="menu-grid">
        <view class="menu-item" @click="goTo('/pages/user/orders')">
          <text class="menu-icon">📦</text>
          <text class="menu-name">我的订单</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/user/favorites')">
          <text class="menu-icon">❤️</text>
          <text class="menu-name">我的收藏</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/user/addresses')">
          <text class="menu-icon">📍</text>
          <text class="menu-name">收货地址</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/user/posts')">
          <text class="menu-icon">✏️</text>
          <text class="menu-name">我的游记</text>
        </view>
      </view>
    </view>
    
    <view class="order-section">
      <view class="section-header">
        <text class="section-title">订单状态</text>
        <text class="section-more">全部订单 →</text>
      </view>
      <view class="order-status">
        <view class="status-item" @click="goOrders('pending')">
          <text class="status-icon">⏳</text>
          <text class="status-name">待支付</text>
          <text class="status-count" v-if="orderStats.pending">{{ orderStats.pending }}</text>
        </view>
        <view class="status-item" @click="goOrders('confirmed')">
          <text class="status-icon">✅</text>
          <text class="status-name">待确认</text>
          <text class="status-count" v-if="orderStats.confirmed">{{ orderStats.confirmed }}</text>
        </view>
        <view class="status-item" @click="goOrders('ongoing')">
          <text class="status-icon">🚀</text>
          <text class="status-name">进行中</text>
          <text class="status-count" v-if="orderStats.ongoing">{{ orderStats.ongoing }}</text>
        </view>
        <view class="status-item" @click="goOrders('completed')">
          <text class="status-icon">🎉</text>
          <text class="status-name">已完成</text>
        </view>
      </view>
    </view>
    
    <view class="settings-section">
      <view class="setting-item" @click="goTo('/pages/user/settings')">
        <text class="setting-icon">⚙️</text>
        <text class="setting-name">账号设置</text>
        <text class="setting-arrow">→</text>
      </view>
      <view class="setting-item" @click="goTo('/pages/user/notifications')">
        <text class="setting-icon">🔔</text>
        <text class="setting-name">消息通知</text>
        <text class="setting-arrow">→</text>
      </view>
      <view class="setting-item" @click="goTo('/pages/user/help')">
        <text class="setting-icon">❓</text>
        <text class="setting-name">帮助中心</text>
        <text class="setting-arrow">→</text>
      </view>
      <view v-if="user.nickname" class="setting-item logout" @click="handleLogout">
        <text class="setting-icon">🚪</text>
        <text class="setting-name">退出登录</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const user = ref({
  nickname: '',
  phone: '',
  avatar: ''
})

const orderStats = ref({
  pending: 2,
  confirmed: 1,
  ongoing: 0,
  completed: 5
})

const goLogin = () => {
  wx.navigateTo({ url: '/pages/user/login' })
}

const goTo = (url) => {
  wx.navigateTo({ url })
}

const goOrders = (status) => {
  wx.navigateTo({ url: `/pages/user/orders?status=${status}` })
}

const handleLogout = () => {
  wx.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        wx.removeStorageSync('token')
        user.value = { nickname: '', phone: '', avatar: '' }
        wx.showToast({ title: '已退出登录', icon: 'success' })
      }
    }
  })
}
</script>

<style scoped>
.user-header {
  background: linear-gradient(135deg, #1F5FA8 0%, #0E3D75 100%);
  padding: 40rpx 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.user-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.5);
  background: white;
}

.user-detail {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 36rpx;
  font-weight: bold;
  color: white;
}

.user-phone {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.login-btn {
  background: rgba(255, 255, 255, 0.2);
  padding: 15rpx 30rpx;
  border-radius: 30rpx;
}

.login-btn text {
  color: white;
  font-size: 28rpx;
}

.menu-section {
  background: white;
  margin: 20rpx;
  border-radius: 12rpx;
  padding: 20rpx;
}

.menu-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.menu-icon {
  font-size: 48rpx;
  margin-bottom: 10rpx;
}

.menu-name {
  font-size: 26rpx;
  color: #666;
}

.order-section {
  background: white;
  margin: 20rpx;
  border-radius: 12rpx;
  padding: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.section-more {
  font-size: 26rpx;
  color: #999;
}

.order-status {
  display: flex;
  justify-content: space-around;
}

.status-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.status-icon {
  font-size: 40rpx;
  margin-bottom: 10rpx;
}

.status-name {
  font-size: 24rpx;
  color: #666;
}

.status-count {
  position: absolute;
  top: -5rpx;
  right: -20rpx;
  background: #E85D2F;
  color: white;
  font-size: 20rpx;
  padding: 2rpx 10rpx;
  border-radius: 20rpx;
}

.settings-section {
  background: white;
  margin: 20rpx;
  border-radius: 12rpx;
  padding: 10rpx 0;
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 25rpx 30rpx;
  border-bottom: 1rpx solid #F5F5F5;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-icon {
  font-size: 32rpx;
  margin-right: 20rpx;
}

.setting-name {
  flex: 1;
  font-size: 30rpx;
  color: #333;
}

.setting-arrow {
  font-size: 28rpx;
  color: #999;
}

.setting-item.logout .setting-name {
  color: #C23A3A;
}
</style>