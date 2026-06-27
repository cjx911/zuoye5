<template>
  <view class="container">
    <view class="date-picker">
      <view class="picker-item">
        <text class="picker-label">入住日期</text>
        <picker mode="date" :value="checkIn" @change="onCheckInChange">
          <text class="picker-value">{{ checkIn || '选择日期' }}</text>
        </picker>
      </view>
      <view class="picker-item">
        <text class="picker-label">离店日期</text>
        <picker mode="date" :value="checkOut" @change="onCheckOutChange">
          <text class="picker-value">{{ checkOut || '选择日期' }}</text>
        </picker>
      </view>
    </view>
    
    <view class="hotel-list">
      <view v-for="hotel in hotels" :key="hotel.id" class="hotel-card" @click="goDetail(hotel)">
        <image :src="hotel.image" mode="aspectFill" class="hotel-img" />
        <view class="hotel-info">
          <text class="hotel-name">{{ hotel.name }}</text>
          <text class="hotel-address">{{ hotel.address }}</text>
          <view class="hotel-tags">
            <text v-for="tag in hotel.tags" :key="tag" class="tag">{{ tag }}</text>
          </view>
          <view class="hotel-footer">
            <view class="hotel-rating">
              <text>⭐ {{ hotel.rating }}</text>
              <text class="review-count">({{ hotel.reviews }}条评价)</text>
            </view>
            <text class="hotel-price">¥{{ hotel.price }}起/晚</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const checkIn = ref('')
const checkOut = ref('')

const hotels = ref([
  { id: 1, name: '古韵苗寨民宿', address: '乌东村古寨路16号', tags: ['山景', '观景阳台', '免费WiFi'], rating: 4.8, reviews: 120, price: 388, image: '/images/hotel/hotel1.jpg' },
  { id: 2, name: '竹林雅居', address: '乌东村竹林深处', tags: ['竹林', '独立卫生间', '空调'], rating: 4.7, reviews: 85, price: 458, image: '/images/hotel/hotel2.jpg' },
  { id: 3, name: '山水人家', address: '乌东村河边', tags: ['水景', '早餐', '热水淋浴'], rating: 4.9, reviews: 68, price: 528, image: '/images/hotel/hotel3.jpg' }
])

const onCheckInChange = (e) => {
  checkIn.value = e.detail.value
}

const onCheckOutChange = (e) => {
  checkOut.value = e.detail.value
}

const goDetail = (hotel) => {
  wx.navigateTo({ url: `/pages/hotel/detail?id=${hotel.id}` })
}
</script>

<style scoped>
.date-picker {
  display: flex;
  background: white;
  padding: 20rpx;
  gap: 20rpx;
}

.picker-item {
  flex: 1;
  background: #F5F5F5;
  border-radius: 12rpx;
  padding: 20rpx;
}

.picker-label {
  font-size: 24rpx;
  color: #999;
  display: block;
  margin-bottom: 10rpx;
}

.picker-value {
  font-size: 28rpx;
  color: #333;
}

.hotel-list {
  padding: 20rpx;
}

.hotel-card {
  background: white;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
}

.hotel-img {
  width: 100%;
  height: 350rpx;
}

.hotel-info {
  padding: 20rpx;
}

.hotel-name {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.hotel-address {
  font-size: 26rpx;
  color: #999;
  margin: 10rpx 0;
}

.hotel-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
  margin-bottom: 15rpx;
}

.tag {
  background: #1F5FA8;
  color: white;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 22rpx;
}

.hotel-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hotel-rating {
  font-size: 26rpx;
  color: #F4A460;
}

.review-count {
  color: #999;
  margin-left: 10rpx;
}

.hotel-price {
  font-size: 32rpx;
  font-weight: bold;
  color: #E85D2F;
}
</style>