<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-box">
        <div class="logo-section">
          <h1>乌东文旅</h1>
          <p>衣食住行综合服务平台</p>
        </div>
        
        <el-tabs v-model="activeTab">
          <el-tab-pane label="登录" name="login">
            <el-form :model="loginForm" @submit.prevent="handleLogin">
              <el-form-item label="手机号">
                <el-input v-model="loginForm.phone" placeholder="请输入手机号" />
              </el-form-item>
              <el-form-item label="密码">
                <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
              </el-form-item>
              <div class="login-links">
                <span>忘记密码?</span>
                <span @click="activeTab = 'register'">注册账号</span>
              </div>
            </el-form>
          </el-tab-pane>
          
          <el-tab-pane label="注册" name="register">
            <el-form :model="registerForm" @submit.prevent="handleRegister">
              <el-form-item label="手机号">
                <el-input v-model="registerForm.phone" placeholder="请输入手机号" />
              </el-form-item>
              <el-form-item label="密码">
                <el-input v-model="registerForm.password" type="password" placeholder="请输入密码(8-20位)" />
              </el-form-item>
              <el-form-item label="确认密码">
                <el-input v-model="registerForm.confirmPassword" type="password" placeholder="请再次输入密码" />
              </el-form-item>
              <el-form-item label="昵称">
                <el-input v-model="registerForm.nickname" placeholder="请输入昵称" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleRegister" style="width: 100%;">注册</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
        
        <div class="third-party-login">
          <div class="divider">
            <span>其他登录方式</span>
          </div>
          <div class="social-buttons">
            <el-button type="success">
              <el-icon><ChatRound /></el-icon>
              微信登录
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authAPI } from '@/api'
import { ElMessage } from 'element-plus'
import { ChatRound } from '@element-plus/icons-vue'

const router = useRouter()

const activeTab = ref('login')

const loginForm = ref({
  phone: '',
  password: ''
})

const registerForm = ref({
  phone: '',
  password: '',
  confirmPassword: '',
  nickname: ''
})

const handleLogin = async () => {
  try {
    const res = await authAPI.login(loginForm.value)
    if (res.success) {
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      ElMessage.success('登录成功')
      router.push('/')
    }
  } catch (error) {
    ElMessage.error('登录失败，请检查账号密码')
  }
}

const handleRegister = async () => {
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    ElMessage.error('两次输入的密码不一致')
    return
  }
  
  try {
    const res = await authAPI.register({
      phone: registerForm.value.phone,
      password: registerForm.value.password,
      nickname: registerForm.value.nickname
    })
    
    if (res.success) {
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      ElMessage.success('注册成功')
      router.push('/')
    }
  } catch (error) {
    ElMessage.error('注册失败')
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #1F5FA8 0%, #0E3D75 100%);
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
  color: var(--color-primary);
  font-size: 28px;
  margin-bottom: 5px;
}

.logo-section p {
  color: var(--color-text-secondary);
  font-size: 14px;
}

.login-links {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  font-size: 12px;
  color: var(--color-text-secondary);
}

.login-links span:last-child {
  color: var(--color-primary);
  cursor: pointer;
}

.third-party-login {
  margin-top: 30px;
}

.divider {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.divider::before, .divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #E5E5E5;
}

.divider span {
  padding: 0 15px;
  color: var(--color-text-tertiary);
  font-size: 12px;
}

.social-buttons {
  display: flex;
  justify-content: center;
}
</style>