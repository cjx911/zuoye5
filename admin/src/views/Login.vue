<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-box">
        <div class="logo-section">
          <h1>乌东文旅管理后台</h1>
          <p>Administrator Login</p>
        </div>
        <el-form :model="loginForm" @submit.prevent="handleLogin">
          <el-form-item label="用户名">
            <el-input v-model="loginForm.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { adminAPI } from '@/api'

const router = useRouter()

const loginForm = ref({
  username: 'admin',
  password: 'admin123'
})

const handleLogin = async () => {
  // 先尝试用后端API登录
  try {
    const res = await adminAPI.login({
      phone: loginForm.value.username,
      password: loginForm.value.password
    })
    if (res.success) {
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      ElMessage.success('登录成功')
      router.push('/dashboard')
      return
    }
  } catch (e) {
    // 后端不可用，使用本地验证
    if (loginForm.value.username === 'admin' && loginForm.value.password === 'admin123') {
      localStorage.setItem('token', 'admin-token')
      ElMessage.success('登录成功（离线模式）')
      router.push('/dashboard')
    } else {
      ElMessage.error('用户名或密码错误')
    }
    return
  }
  ElMessage.error('用户名或密码错误')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0E3D75 0%, #1F5FA8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-container {
  width: 100%;
  max-width: 400px;
  padding: 20px;
}

.login-box {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.logo-section {
  text-align: center;
  margin-bottom: 30px;
}

.logo-section h1 {
  color: #0E3D75;
  font-size: 24px;
  margin-bottom: 5px;
}

.logo-section p {
  color: #999;
  font-size: 14px;
}
</style>