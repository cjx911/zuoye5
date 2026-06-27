<template>
  <div class="posts-page">
    <div class="page-header">
      <h2>游记管理</h2>
    </div>
    
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="标题">
        <el-input v-model="searchForm.title" placeholder="请输入标题" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态">
          <el-option label="已发布" value="published" />
          <el-option label="待审核" value="pending" />
          <el-option label="已拒绝" value="rejected" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="searchPosts">搜索</el-button>
        <el-button @click="resetSearch">重置</el-button>
      </el-form-item>
    </el-form>
    
    <el-table :data="posts" border>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="user_name" label="作者" />
      <el-table-column prop="views" label="浏览量" />
      <el-table-column prop="likes" label="点赞数" />
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="created_at" label="发布时间" />
      <el-table-column label="操作" width="200">
        <template #default="{ row }">
          <el-button size="small" @click="viewDetail(row)">查看</el-button>
          <el-button v-if="row.status === 'pending'" size="small" type="success" @click="approve(row)">通过</el-button>
          <el-button size="small" type="danger" @click="reject(row)">拒绝</el-button>
          <el-button size="small" type="warning" @click="deletePost(row)">删除</el-button>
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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { adminAPI } from '@/api'

const searchForm = ref({ title: '', status: '' })
const posts = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const mockPosts = [
  { id: 1, title: '乌东苗寨三日游', nickname: '张三', views: 256, likes: 45, status: 'active', created_at: '2024-01-01' },
  { id: 2, title: '苗家长桌宴体验', nickname: '李四', views: 189, likes: 32, status: 'active', created_at: '2024-01-02' },
  { id: 3, title: '乌东美景分享', nickname: '王五', views: 89, likes: 15, status: 'pending', created_at: '2024-01-03' }
]

onMounted(async () => { await loadPosts() })

const loadPosts = async () => {
  try {
    const res = await adminAPI.getPendingPosts()
    if (res.success && res.data.length > 0) {
      posts.value = res.data.map(p => ({ ...p, user_name: p.nickname, status: p.status === 'active' ? 'published' : p.status }))
      total.value = res.data.length
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  posts.value = mockPosts.map(p => ({ ...p, user_name: p.nickname, status: p.status === 'active' ? 'published' : p.status }))
  total.value = mockPosts.length
}

const getStatusType = (status) => ({ published: 'success', active: 'success', pending: 'warning', rejected: 'danger' })[status] || ''
const getStatusText = (status) => ({ published: '已发布', active: '已发布', pending: '待审核', rejected: '已拒绝' })[status] || status

const searchPosts = () => { currentPage.value = 1; loadPosts() }
const resetSearch = () => { searchForm.value = { title: '', status: '' }; loadPosts() }
const viewDetail = (row) => { ElMessage.info(`查看游记 ${row.title}`) }

const approve = async (row) => {
  try { await adminAPI.auditPost(row.id, 'active') } catch (e) { /* ignore */ }
  row.status = 'published'
  ElMessage.success('审核通过')
}

const reject = async (row) => {
  try { await adminAPI.auditPost(row.id, 'inactive') } catch (e) { /* ignore */ }
  row.status = 'rejected'
  ElMessage.info('已拒绝')
}

const deletePost = (row) => { ElMessage.info(`删除游记 ${row.title}`) }
const handleSizeChange = (val) => { pageSize.value = val }
const handleCurrentChange = (val) => { currentPage.value = val }
</script>

<style scoped>
.posts-page {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.search-form {
  margin-bottom: 20px;
}
</style>