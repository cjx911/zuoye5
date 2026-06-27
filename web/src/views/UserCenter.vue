<template>
  <div class="user-center">
    <div class="user-header">
      <div class="avatar-section">
        <img :src="userInfo.avatar || '/images/default-avatar.png'" class="avatar">
        <div class="user-info">
          <h2>{{ userInfo.nickname }}</h2>
          <p>{{ userInfo.phone }}</p>
          <span :class="['role-tag', userInfo.role]">
            {{ getRoleText(userInfo.role) }}
          </span>
        </div>
      </div>
      <el-button type="primary" @click="editProfile">编辑资料</el-button>
    </div>
    
    <!-- 功能菜单 -->
    <el-row :gutter="20">
      <el-col :span="6">
        <div class="menu-card" @click="goTo('/user/orders')">
          <el-icon :size="32"><ShoppingCart /></el-icon>
          <span>我的订单</span>
          <el-icon class="arrow"><ArrowRight /></el-icon>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="menu-card" @click="goTo('/user/favorites')">
          <el-icon :size="32"><Star /></el-icon>
          <span>我的收藏</span>
          <el-icon class="arrow"><ArrowRight /></el-icon>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="menu-card" @click="goTo('/user/addresses')">
          <el-icon :size="32"><MapLocation /></el-icon>
          <span>收货地址</span>
          <el-icon class="arrow"><ArrowRight /></el-icon>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="menu-card" @click="goTo('/user/posts')">
          <el-icon :size="32"><Edit /></el-icon>
          <span>我的游记</span>
          <el-icon class="arrow"><ArrowRight /></el-icon>
        </div>
      </el-col>
    </el-row>
    
    <!-- 订单统计 -->
    <div class="stats-card">
      <h3>订单概览</h3>
      <div class="stats-row">
        <div class="stat-item">
          <span class="stat-value">{{ orderStats.pending }}</span>
          <span class="stat-label">待支付</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ orderStats.confirmed }}</span>
          <span class="stat-label">待确认</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ orderStats.ongoing }}</span>
          <span class="stat-label">进行中</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ orderStats.completed }}</span>
          <span class="stat-label">已完成</span>
        </div>
      </div>
    </div>
    
    <!-- 设置 -->
    <div class="settings-card">
      <div class="setting-item" @click="goTo('/user/settings')">
        <el-icon><Setting /></el-icon>
        <span>账号设置</span>
        <el-icon class="arrow"><ArrowRight /></el-icon>
      </div>
      <div class="setting-item" @click="goTo('/user/notifications')">
        <el-icon><Bell /></el-icon>
        <span>消息通知</span>
        <el-icon class="arrow"><ArrowRight /></el-icon>
      </div>
      <div class="setting-item" @click="goTo('/user/help')">
        <el-icon><Help /></el-icon>
        <span>帮助中心</span>
        <el-icon class="arrow"><ArrowRight /></el-icon>
      </div>
      <div class="setting-item danger" @click="handleLogout">
        <el-icon><Switch /></el-icon>
        <span>退出登录</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ShoppingCart, Star, MapLocation, Edit, ArrowRight, Setting, Bell, Help, Switch } from '@element-plus/icons-vue'
import { userAPI } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()

const userInfo = ref({
  nickname: '',
  phone: '',
  avatar: '',
  role: 'user'
})

const orderStats = ref({
  pending: 0,
  confirmed: 0,
  ongoing: 0,
  completed: 0
})

onMounted(async () => {
  await loadUserInfo()
})

const loadUserInfo = async () => {
  try {
    const res = await userAPI.getProfile()
    userInfo.value = res.data
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
}

const getRoleText = (role) => {
  const roles = {
    user: '普通用户',
    merchant: '商家',
    admin: '管理员'
  }
  return roles[role] || '普通用户'
}

const goTo = (path) => {
  router.push(path)
}

const editProfile = () => {
  router.push('/user/profile')
}

const handleLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>

<style scoped>
.user-center {
  padding: 20px;
}

.user-header {
  background: linear-gradient(135deg, #1F5FA8 0%, #0E3D75 100%);
  border-radius: 12px;
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.avatar-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid white;
}

.user-info {
  color: white;
}

.user-info h2 {
  margin: 0;
}

.user-info p {
  margin: 5px 0;
  opacity: 0.8;
}

.role-tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  margin-top: 5px;
}

.role-tag.user {
  background: rgba(255, 255, 255, 0.2);
}

.role-tag.merchant {
  background: #E85D2F;
}

.role-tag.admin {
  background: #6B8E3D;
}

.menu-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.3s;
}

.menu-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.10);
}

.menu-card span {
  color: var(--color-text-primary);
  font-weight: 500;
}

.menu-card .arrow {
  color: var(--color-text-tertiary);
}

.stats-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin: 20px 0;
}

.stats-card h3 {
  margin-bottom: 20px;
  color: var(--color-text-primary);
}

.stats-row {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: bold;
  color: var(--color-primary);
}

.stat-label {
  color: var(--color-text-secondary);
  font-size: 12px;
}

.settings-card {
  background: white;
  border-radius: 8px;
  padding: 10px 0;
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  cursor: pointer;
  border-bottom: 1px solid #F0F0F0;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item span {
  flex: 1;
  color: var(--color-text-primary);
  margin-left: 10px;
}

.setting-item .arrow {
  color: var(--color-text-tertiary);
}

.setting-item.danger {
  color: var(--color-error);
}

.setting-item.danger span {
  color: var(--color-error);
}
</style>