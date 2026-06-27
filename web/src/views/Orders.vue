<template>
  <div class="orders-page">
    <div class="page-header">
      <el-button @click="goBack" class="back-btn">
        <el-icon><ArrowLeft /></el-icon>
        返回
      </el-button>
      <h2>我的订单</h2>
    </div>
    
    <div class="filter-tabs">
      <el-tabs v-model="activeTab" @tab-change="loadOrders">
        <el-tab-pane label="全部" name="all"></el-tab-pane>
        <el-tab-pane label="待支付" name="pending"></el-tab-pane>
        <el-tab-pane label="待确认" name="confirmed"></el-tab-pane>
        <el-tab-pane label="进行中" name="ongoing"></el-tab-pane>
        <el-tab-pane label="已完成" name="completed"></el-tab-pane>
      </el-tabs>
    </div>
    
    <div class="order-list" v-if="orders.length > 0">
      <div class="order-card" v-for="order in orders" :key="order.id">
        <div class="order-header">
          <span class="order-no">订单号：{{ order.order_no }}</span>
          <span :class="['order-status', order.status]">{{ getStatusText(order.status) }}</span>
        </div>
        
        <div class="order-items">
          <div class="order-item">
            <img :src="order.product_image || '/images/default-product.png'" class="product-image">
            <div class="product-info">
              <h3>{{ order.product_name || order.route_name || '商品' }}</h3>
              <p class="product-desc">{{ order.product_description || '' }}</p>
            </div>
            <div class="product-price">
              <span class="price">¥{{ order.total_price.toFixed(2) }}</span>
              <span class="quantity">x{{ order.people_count || 1 }}</span>
            </div>
          </div>
        </div>
        
        <div class="order-footer">
          <span class="order-time">下单时间：{{ order.created_at || new Date().toLocaleString() }}</span>
          <div class="order-actions">
            <el-button v-if="order.status === 'pending'" type="primary" @click="handlePay(order)">支付</el-button>
            <el-button v-if="order.status === 'pending'" @click="handleCancel(order)">取消订单</el-button>
            <el-button v-if="order.status === 'completed'" type="success" @click="handleReview(order)">评价</el-button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="empty-state" v-else>
      <el-icon :size="64" class="empty-icon"><ShoppingCart /></el-icon>
      <p>暂无订单</p>
      <el-button type="primary" @click="goBack">去购物</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ShoppingCart } from '@element-plus/icons-vue'
import { userAPI } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()
const activeTab = ref('all')
const orders = ref([])

onMounted(() => {
  const token = localStorage.getItem('token')
  if (!token) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  loadOrders()
})

const loadOrders = async () => {
  try {
    const params = activeTab.value !== 'all' ? { status: activeTab.value } : {}
    const res = await userAPI.getOrders(params)
    orders.value = res.data || []
  } catch (error) {
    console.error('获取订单失败:', error)
    orders.value = []
  }
}

const getStatusText = (status) => {
  const statusMap = {
    pending: '待支付',
    confirmed: '已确认',
    ongoing: '进行中',
    completed: '已完成',
    cancelled: '已取消'
  }
  return statusMap[status] || status
}

const goBack = () => {
  router.back()
}

const handlePay = async (order) => {
  try {
    const res = await userAPI.payOrder(order.id)
    if (res.success) {
      ElMessage.success('支付成功')
      loadOrders()
    }
  } catch (error) {
    ElMessage.error('支付失败')
  }
}

const handleCancel = async (order) => {
  try {
    const res = await userAPI.cancelOrder(order.id)
    if (res.success) {
      ElMessage.success('已取消订单')
      loadOrders()
    }
  } catch (error) {
    ElMessage.error('取消订单失败')
  }
}

const handleReview = (order) => {
  ElMessage.info('评价功能开发中')
}
</script>

<style scoped>
.orders-page {
  padding: 20px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 5px;
}

.page-header h2 {
  margin: 0;
  color: var(--color-text-primary);
}

.filter-tabs {
  margin-bottom: 20px;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.order-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #F5F5F5;
}

.order-no {
  color: var(--color-text-secondary);
  font-size: 14px;
}

.order-status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.order-status.pending {
  background: #FFF7E6;
  color: #D46B08;
}

.order-status.confirmed {
  background: #E6F7FF;
  color: #1890FF;
}

.order-status.ongoing {
  background: #F6FFED;
  color: #52C41A;
}

.order-status.completed {
  background: #F5F5F5;
  color: #8C8C8C;
}

.order-status.cancelled {
  background: #FFF1F0;
  color: #FF4D4F;
}

.order-items {
  margin-bottom: 15px;
}

.order-item {
  display: flex;
  gap: 15px;
}

.product-image {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  object-fit: cover;
}

.product-info {
  flex: 1;
}

.product-info h3 {
  margin: 0 0 8px 0;
  font-size: 16px;
  color: var(--color-text-primary);
}

.product-desc {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 14px;
}

.product-price {
  text-align: right;
}

.price {
  display: block;
  font-size: 18px;
  font-weight: bold;
  color: var(--color-primary);
}

.quantity {
  color: var(--color-text-secondary);
  font-size: 14px;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #F5F5F5;
}

.order-time {
  color: var(--color-text-tertiary);
  font-size: 12px;
}

.order-actions {
  display: flex;
  gap: 10px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  color: #D9D9D9;
  margin-bottom: 20px;
}

.empty-state p {
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}
</style>