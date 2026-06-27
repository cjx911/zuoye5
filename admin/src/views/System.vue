<template>
  <div class="system-page">
    <div class="page-header">
      <h2>系统设置</h2>
    </div>
    
    <el-tabs v-model="activeTab">
      <el-tab-pane label="基本设置" name="basic">
        <el-form :model="basicSettings" label-width="120px" class="settings-form">
          <el-form-item label="网站名称">
            <el-input v-model="basicSettings.site_name" />
          </el-form-item>
          <el-form-item label="网站简介">
            <el-input v-model="basicSettings.site_desc" type="textarea" />
          </el-form-item>
          <el-form-item label="客服电话">
            <el-input v-model="basicSettings.service_phone" />
          </el-form-item>
          <el-form-item label="客服邮箱">
            <el-input v-model="basicSettings.service_email" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveSettings('basic')">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      
      <el-tab-pane label="支付设置" name="payment">
        <el-form :model="paymentSettings" label-width="120px" class="settings-form">
          <el-form-item label="微信支付">
            <el-switch v-model="paymentSettings.wechat_enabled" />
          </el-form-item>
          <el-form-item label="商户号">
            <el-input v-model="paymentSettings.wechat_mch_id" />
          </el-form-item>
          <el-form-item label="API密钥">
            <el-input v-model="paymentSettings.wechat_key" type="password" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveSettings('payment')">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      
      <el-tab-pane label="短信设置" name="sms">
        <el-form :model="smsSettings" label-width="120px" class="settings-form">
          <el-form-item label="短信服务">
            <el-switch v-model="smsSettings.enabled" />
          </el-form-item>
          <el-form-item label="API密钥">
            <el-input v-model="smsSettings.api_key" type="password" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveSettings('sms')">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('basic')

const basicSettings = ref({
  site_name: '乌东文旅综合服务平台',
  site_desc: '衣食住行一站式服务',
  service_phone: '400-888-8888',
  service_email: 'service@wudong.com'
})

const paymentSettings = ref({
  wechat_enabled: true,
  wechat_mch_id: '',
  wechat_key: ''
})

const smsSettings = ref({
  enabled: true,
  api_key: ''
})

const saveSettings = (type) => {
  ElMessage.success(`${type === 'basic' ? '基本' : type === 'payment' ? '支付' : '短信'}设置已保存`)
}
</script>

<style scoped>
.system-page {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.settings-form {
  max-width: 600px;
}
</style>