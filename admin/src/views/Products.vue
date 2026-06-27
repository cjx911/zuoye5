<template>
  <div class="products-page">
    <div class="page-header">
      <h2>商品管理</h2>
      <el-button type="primary" @click="showAddModal = true">新增商品</el-button>
    </div>
    
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="商品名称">
        <el-input v-model="searchForm.name" placeholder="请输入商品名称" />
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
        <el-button type="primary" @click="searchProducts">搜索</el-button>
        <el-button @click="resetSearch">重置</el-button>
      </el-form-item>
    </el-form>
    
    <el-table :data="products" border>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="商品名称" />
      <el-table-column prop="category" label="分类">
        <template #default="{ row }">
          <el-tag>{{ getCategoryText(row.category) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="price" label="价格" />
      <el-table-column prop="stock" label="库存" />
      <el-table-column prop="sales" label="销量" />
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-switch v-model="row.status" />
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-button size="small" @click="editProduct(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteProduct(row)">删除</el-button>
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
    
    <el-dialog :visible="showAddModal" title="新增商品" @close="closeModal">
      <el-form :model="form" label-width="80px">
        <el-form-item label="商品名称">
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
        <el-form-item label="价格">
          <el-input v-model="form.price" />
        </el-form-item>
        <el-form-item label="库存">
          <el-input v-model="form.stock" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" />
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
import request from '@/api/request'

const searchForm = ref({ name: '', category: '' })
const products = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const showAddModal = ref(false)
const form = ref({ name: '', category: '', price: '', stock: '', description: '' })

const mockProducts = [
  { id: 1, name: '苗家银饰项链', category: 'clothing', price: 199, stock: 100, sales: 50, status: true },
  { id: 2, name: '手工蜡染布', category: 'clothing', price: 88, stock: 200, sales: 120, status: true },
  { id: 3, name: '苗家酸汤鱼', category: 'food', price: 68, stock: 50, sales: 200, status: true },
  { id: 4, name: '山景大床房', category: 'hotel', price: 288, stock: 10, sales: 80, status: true }
]

onMounted(async () => { await loadProducts() })

const loadProducts = async () => {
  try {
    const res = await request.get('/products', { params: { page: currentPage.value, limit: pageSize.value } })
    if (res.success && res.data.length > 0) {
      products.value = res.data.map(p => ({
        ...p,
        name: p.title,
        category: 'clothing',
        price: p.price,
        stock: p.stock || 0,
        sales: p.sales || 0,
        status: p.status === 'active'
      }))
      total.value = res.pagination?.total || res.data.length
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  products.value = [...mockProducts]
  total.value = mockProducts.length
}

const getCategoryText = (cat) => ({ clothing: '衣', food: '食', hotel: '住', travel: '行' })[cat] || cat

const searchProducts = () => { currentPage.value = 1; loadProducts() }
const resetSearch = () => { searchForm.value = { name: '', category: '' }; loadProducts() }
const editProduct = (row) => { ElMessage.info(`编辑商品 ${row.name}`) }
const deleteProduct = (row) => { ElMessage.info(`删除商品 ${row.name}`) }
const handleSizeChange = (val) => { pageSize.value = val; loadProducts() }
const handleCurrentChange = (val) => { currentPage.value = val; loadProducts() }
const closeModal = () => { showAddModal.value = false; form.value = { name: '', category: '', price: '', stock: '', description: '' } }
const submitForm = () => { ElMessage.success('商品新增成功'); closeModal() }
</script>

<style scoped>
.products-page {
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