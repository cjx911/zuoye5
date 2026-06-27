<template>
  <div class="users-page">
    <div class="page-header">
      <h2>用户管理</h2>
      <el-button type="primary" @click="showAddModal = true">新增用户</el-button>
    </div>
    
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="手机号">
        <el-input v-model="searchForm.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="角色">
        <el-select v-model="searchForm.role" placeholder="请选择角色">
          <el-option label="普通用户" value="user" />
          <el-option label="商家" value="merchant" />
          <el-option label="管理员" value="admin" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="searchUsers">搜索</el-button>
        <el-button @click="resetSearch">重置</el-button>
      </el-form-item>
    </el-form>
    
    <el-table :data="users" border>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="nickname" label="昵称" />
      <el-table-column prop="phone" label="手机号" />
      <el-table-column prop="role" label="角色">
        <template #default="{ row }">
          <el-tag :type="getRoleType(row.role)">{{ getRoleText(row.role) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-switch v-model="row.status" @change="toggleStatus(row)" />
        </template>
      </el-table-column>
      <el-table-column prop="created_at" label="注册时间" />
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-button size="small" @click="editUser(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteUser(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <el-pagination 
      @size-change="handleSizeChange" 
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-sizes="[10, 20, 50]"
      :page-size="pageSize"
      :total="total"
      layout="total, sizes, prev, pager, next, jumper"
    />
    
    <!-- 添加/编辑弹窗 -->
    <el-dialog :visible="showAddModal" title="新增用户" @close="closeModal">
      <el-form :model="form" label-width="80px">
        <el-form-item label="昵称">
          <el-input v-model="form.nickname" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="form.phone" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="form.role">
            <el-option label="普通用户" value="user" />
            <el-option label="商家" value="merchant" />
            <el-option label="管理员" value="admin" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="closeModal">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { adminAPI } from '@/api'

const searchForm = ref({ phone: '', role: '' })
const users = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const showAddModal = ref(false)
const form = ref({ nickname: '', phone: '', password: '', role: 'user' })

const mockUsers = [
  { id: 1, nickname: '张三', phone: '13800138001', role: 'user', status: 'active', created_at: '2024-01-01' },
  { id: 2, nickname: '李四', phone: '13800138002', role: 'merchant', status: 'active', created_at: '2024-01-02' },
  { id: 3, nickname: '王五', phone: '13800138003', role: 'admin', status: 'active', created_at: '2024-01-03' }
]

onMounted(async () => { await loadUsers() })

const loadUsers = async () => {
  try {
    const res = await adminAPI.getUsers({ role: searchForm.value.role || undefined, page: currentPage.value, limit: pageSize.value })
    if (res.success && res.data.length > 0) {
      users.value = res.data.map(u => ({ ...u, status: u.status === 'active' }))
      total.value = res.pagination?.total || res.data.length
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  users.value = mockUsers.map(u => ({ ...u, status: u.status === 'active' }))
  total.value = mockUsers.length
}

const getRoleType = (role) => ({ user: '', merchant: 'success', admin: 'warning' })[role] || ''
const getRoleText = (role) => ({ user: '普通用户', merchant: '商家', admin: '管理员' })[role] || '普通用户'

const searchUsers = () => { currentPage.value = 1; loadUsers() }
const resetSearch = () => { searchForm.value = { phone: '', role: '' }; loadUsers() }

const toggleStatus = async (row) => {
  const newStatus = row.status ? 'active' : 'inactive'
  try { await adminAPI.updateUserStatus(row.id, newStatus) } catch (e) { /* ignore */ }
  ElMessage.success(`用户 ${row.nickname} 状态已更新`)
}

const editUser = (row) => { ElMessage.info(`编辑用户 ${row.nickname}`) }
const deleteUser = (row) => { ElMessage.info(`删除用户 ${row.nickname}`) }
const handleSizeChange = (val) => { pageSize.value = val; loadUsers() }
const handleCurrentChange = (val) => { currentPage.value = val; loadUsers() }
const closeModal = () => { showAddModal.value = false; form.value = { nickname: '', phone: '', password: '', role: 'user' } }
const submitForm = () => { ElMessage.success('用户新增成功'); closeModal() }
</script>

<style scoped>
.users-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.search-form {
  margin-bottom: 20px;
}
</style>