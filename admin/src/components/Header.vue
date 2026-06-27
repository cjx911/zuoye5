<template>
  <div class="header">
    <div class="header-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>{{ title }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="header-right">
      <el-dropdown @command="handleCommand">
        <span class="user-info">
          <el-icon><Bell /></el-icon>
          <span>管理员</span>
          <el-icon class="arrow"><ArrowDown /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">个人中心</el-dropdown-item>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Bell, ArrowDown } from '@element-plus/icons-vue'

const route = useRoute()

const titleMap = {
  '/dashboard': '数据统计',
  '/users': '用户管理',
  '/merchants': '商家管理',
  '/products': '商品管理',
  '/orders': '订单管理',
  '/posts': '游记管理',
  '/system': '系统设置'
}

const title = computed(() => titleMap[route.path] || '')

const handleCommand = (command) => {
  if (command === 'logout') {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }
}
</script>

<style scoped>
.header {
  height: 60px;
  background: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid #E5E5E5;
}

.header-left {
  flex: 1;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.user-info .arrow {
  font-size: 14px;
}
</style>