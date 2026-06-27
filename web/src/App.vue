<template>
  <div id="app">
    <el-container>
      <!-- 顶部导航 -->
      <el-header v-if="!currentRoute.meta.hideNavbar">
        <nav-bar />
      </el-header>
      
      <!-- 主内容区 -->
      <el-main>
        <router-view />
      </el-main>
      
      <!-- 底部 -->
      <el-footer v-if="!currentRoute.meta.hideFooter">
        <footer-bar />
      </el-footer>
    </el-container>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import FooterBar from '@/components/FooterBar.vue'

const currentRoute = useRoute()
</script>

<style>
#app {
  min-height: 100vh;
}

.el-header {
  background: #1F5FA8;
  height: 60px;
}

.el-main {
  padding: 20px;
  min-height: calc(100vh - 120px);
}

.el-footer {
  background: #0E3D75;
  height: 60px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>