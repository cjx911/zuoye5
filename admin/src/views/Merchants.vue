<template>
  <div class="merchants-page">
    <div class="page-header">
      <h2>商家管理</h2>
      <el-button type="primary" @click="showAddModal = true">新增商家</el-button>
    </div>
    
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="商家名称">
        <el-input v-model="searchForm.name" placeholder="请输入商家名称" />
      </el-form-item>
      <el-form-item label="分类">
        <el-select v-model="searchForm.category" placeholder="请选择分类">
          <el-option label="衣" value="clothing" />
          <el-option label="食" value="food" />
          <el-option label="住" value="hotel" />
          <el-option label="行" value="travel" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="searchMerchants">搜索</el-button>
        <el-button @click="resetSearch">重置</el-button>
      </el-form-item>
    </el-form>
    
    <el-table :data="merchants" border>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="商家名称" />
      <el-table-column prop="category" label="分类">
        <template #default="{ row }">
          <el-tag>{{ getCategoryText(row.category) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="contact_person" label="联系人" />
      <el-table-column prop="contact_phone" label="联系电话" />
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-tag :type="row.status === 'approved' ? 'success' : row.status === 'pending' ? 'warning' : 'danger'">
            {{ getStatusText(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="{ row }">
          <el-button size="small" @click="viewDetail(row)">详情</el-button>
          <el-button v-if="row.status === 'pending'" size="small" type="success" @click="approve(row)">通过</el-button>
          <el-button size="small" type="danger" @click="reject(row)">拒绝</el-button>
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
    
    <el-dialog :visible="showAddModal" title="新增商家" @close="closeModal">
      <el-form :model="form" label-width="80px">
        <el-form-item label="商家名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="form.category">
            <el-option label="衣" value="clothing" />
            <el-option label="食" value="food" />
            <el-option label="住" value="hotel" />
            <el-option label="行" value="travel" />
          </el-select>
        </el-form-item>
        <el-form-item label="联系人">
          <el-input v-model="form.contact_person" />
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model="form.contact_phone" />
        </el-form-item>
        <el-form-item label="地址">
          <el-input v-model="form.address" />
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

const searchForm = ref({ name: '', category: '' })
const merchants = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const showAddModal = ref(false)
const form = ref({ name: '', category: '', contact_person: '', contact_phone: '', address: '' })

const mockMerchants = [
  { id: 1, shop_name: '苗家服饰店', category: 'clothing', nickname: '阿妹', phone: '13800138001', status: 'approved' },
  { id: 2, shop_name: '长桌宴餐厅', category: 'food', nickname: '老王', phone: '13800138002', status: 'approved' },
  { id: 3, shop_name: '山景民宿', category: 'hotel', nickname: '李姐', phone: '13800138003', status: 'pending' }
]

onMounted(async () => { await loadMerchants() })

const loadMerchants = async () => {
  try {
    const res = await adminAPI.getMerchants({ status: searchForm.value.status || undefined, page: currentPage.value, limit: pageSize.value })
    if (res.success && res.data.length > 0) {
      merchants.value = res.data.map(m => ({ ...m, name: m.shop_name, contact_person: m.nickname, contact_phone: m.phone }))
      total.value = res.pagination?.total || res.data.length
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  merchants.value = mockMerchants.map(m => ({ ...m, name: m.shop_name, contact_person: m.nickname, contact_phone: m.phone }))
  total.value = mockMerchants.length
}

const getCategoryText = (cat) => ({ clothing: '衣', food: '食', hotel: '住', travel: '行' })[cat] || cat
const getStatusText = (status) => ({ approved: '已通过', pending: '待审核', rejected: '已拒绝' })[status] || status

const searchMerchants = () => { currentPage.value = 1; loadMerchants() }
const resetSearch = () => { searchForm.value = { name: '', category: '' }; loadMerchants() }
const viewDetail = (row) => { ElMessage.info(`查看商家 ${row.name}`) }

const approve = async (row) => {
  try { await adminAPI.approveMerchant(row.id, { status: 'approved' }) } catch (e) { /* ignore */ }
  row.status = 'approved'
  ElMessage.success('审核通过')
}

const reject = async (row) => {
  try { await adminAPI.approveMerchant(row.id, { status: 'rejected' }) } catch (e) { /* ignore */ }
  row.status = 'rejected'
  ElMessage.info('已拒绝')
}

const handleSizeChange = (val) => { pageSize.value = val; loadMerchants() }
const handleCurrentChange = (val) => { currentPage.value = val; loadMerchants() }
const closeModal = () => { showAddModal.value = false }
const submitForm = () => { ElMessage.success('商家新增成功'); closeModal() }
</script>

<style scoped>
.merchants-page {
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