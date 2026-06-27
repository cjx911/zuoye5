<template>
  <div class="sidebar">
    <div class="logo">
      <h2>乌东文旅管理</h2>
    </div>
    <el-menu :default-active="activeMenu" router>
      <el-menu-item index="/dashboard">
        <el-icon><DataAnalysis /></el-icon>
        <span>数据统计</span>
      </el-menu-item>
      <el-menu-item index="/users">
        <el-icon><User /></el-icon>
        <span>用户管理</span>
      </el-menu-item>
      <el-menu-item index="/merchants">
        <el-icon><Shop /></el-icon>
        <span>商家管理</span>
      </el-menu-item>
      <el-menu-item index="/products">
        <el-icon><ShoppingBag /></el-icon>
        <span>商品管理</span>
      </el-menu-item>
      <el-menu-item index="/orders">
        <el-icon><Document /></el-icon>
        <span>订单管理</span>
      </el-menu-item>
      <el-menu-item index="/posts">
        <el-icon><EditPen /></el-icon>
        <span>游记管理</span>
      </el-menu-item>
      <el-menu-item index="/system">
        <el-icon><Setting /></el-icon>
        <span>系统设置</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { DataAnalysis, User, Shop, ShoppingBag, Document, EditPen, Setting } from '@element-plus/icons-vue'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped>
.sidebar {
  width: 220px;
  background: #0E3D75;
  color: white;
  display: flex;
  flex-direction: column;
}

.logo {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo h2 {
  margin: 0;
  font-size: 18px;
}

.el-menu {
  border-right: none;
  background: transparent;
  flex: 1;
}

.el-menu-item {
  color: rgba(255, 255, 255, 0.8);
}

.el-menu-item.is-active {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}
</style>