<template>
  <div class="nav-bar">
    <div class="nav-left">
      <router-link to="/" class="logo">
        <h1>乌东文旅</h1>
      </router-link>
    </div>
    
    <div class="nav-center">
      <router-link to="/clothing" class="nav-item">衣 - 非遗商品</router-link>
      <router-link to="/food" class="nav-item">食 - 餐饮美食</router-link>
      <router-link to="/hotel" class="nav-item">住 - 住宿预订</router-link>
      <router-link to="/travel" class="nav-item">行 - 线路订票</router-link>
      <router-link to="/community" class="nav-item">社区 - 游记分享</router-link>
    </div>
    
    <div class="nav-right">
      <el-input 
        v-model="searchKeyword" 
        placeholder="搜索商品/民宿/游记" 
        style="width: 200px"
        @keyup.enter="handleSearch"
      >
        <template #suffix>
          <el-icon @click="handleSearch"><Search /></el-icon>
        </template>
      </el-input>
      
      <div class="user-actions">
        <router-link to="/user" class="user-link" v-if="isLoggedIn">
          <el-icon><User /></el-icon>
          个人中心
        </router-link>
        <router-link to="/login" v-else class="user-link">
          登录/注册
        </router-link>
        
        <router-link to="/cart" class="user-link">
          <el-icon><ShoppingCart /></el-icon>
          购物车
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Search, User, ShoppingCart } from '@element-plus/icons-vue'

const router = useRouter()
const searchKeyword = ref('')

const isLoggedIn = computed(() => {
  return localStorage.getItem('token')
})

const handleSearch = () => {
  if (searchKeyword.value) {
    router.push({ path: '/search', query: { keyword: searchKeyword.value } })
  }
}
</script>

<style scoped>
.nav-bar {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.nav-left .logo h1 {
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.nav-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
}

.nav-item {
  color: white;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s;
}

.nav-item:hover {
  color: #E8F1FB;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-link {
  color: white;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
}

.user-link:hover {
  color: #E8F1FB;
}
</style>