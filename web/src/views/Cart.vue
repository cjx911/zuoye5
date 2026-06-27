<template>
  <div class="cart-page">
    <div class="page-header">
      <h1>购物车</h1>
    </div>
    
    <div v-if="cartItems.length === 0" class="empty-cart">
      <el-icon :size="80"><ShoppingCart /></el-icon>
      <p>购物车是空的</p>
      <el-button type="primary" @click="goShopping">去逛逛</el-button>
    </div>
    
    <div v-else class="cart-list">
      <div v-for="item in cartItems" :key="item.id" class="cart-item card">
        <img :src="item.image" :alt="item.title">
        <div class="item-info">
          <h3>{{ item.title }}</h3>
          <p class="spec">{{ item.spec }}</p>
          <div class="price">¥{{ item.price }}</div>
        </div>
        <div class="item-actions">
          <div class="quantity-control">
            <el-button @click="decreaseQty(item)">-</el-button>
            <span>{{ item.quantity }}</span>
            <el-button @click="increaseQty(item)">+</el-button>
          </div>
          <div class="total-price">¥{{ item.price * item.quantity }}</div>
          <el-button @click="removeItem(item)" type="danger" size="small">删除</el-button>
        </div>
      </div>
      
      <div class="checkout-bar">
        <span class="total">共 {{ totalCount }} 件商品，合计：¥{{ totalPrice }}</span>
        <el-button type="primary" size="large" @click="checkout">结算</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ShoppingCart } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { orderAPI } from '@/api'

const router = useRouter()

const cartItems = ref([])

const totalCount = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

onMounted(async () => {
  await loadCart()
})

const loadCart = async () => {
  try {
    const res = await orderAPI.getCart()
    if (res.success && res.data.length > 0) {
      cartItems.value = res.data.map(item => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        image: item.main_image || '/images/clothing/clothing1.jpg',
        spec: item.sku_name || '默认规格'
      }))
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  // 模拟购物车数据
  const saved = localStorage.getItem('cart')
  if (saved) {
    try { cartItems.value = JSON.parse(saved) } catch (e) { /* ignore */ }
  }
  if (cartItems.value.length === 0) {
    cartItems.value = [
      { id: 1, title: '苗族银饰项链', spec: '银色 / 45cm', price: 368, quantity: 1, image: '/images/clothing/clothing1.jpg' },
      { id: 2, title: '苗族蜡染长裙', spec: '蓝色 / L码', price: 298, quantity: 2, image: '/images/clothing/clothing2.png' }
    ]
  }
}

const saveCartLocally = () => {
  localStorage.setItem('cart', JSON.stringify(cartItems.value))
}

const increaseQty = async (item) => {
  item.quantity++
  saveCartLocally()
  try {
    await orderAPI.updateCart(item.id, { quantity: item.quantity })
  } catch (e) { /* ignore */ }
}

const decreaseQty = async (item) => {
  if (item.quantity > 1) {
    item.quantity--
    saveCartLocally()
    try {
      await orderAPI.updateCart(item.id, { quantity: item.quantity })
    } catch (e) { /* ignore */ }
  }
}

const removeItem = async (item) => {
  const index = cartItems.value.findIndex(i => i.id === item.id)
  if (index > -1) {
    cartItems.value.splice(index, 1)
    saveCartLocally()
    ElMessage.success('已从购物车移除')
    try {
      await orderAPI.deleteFromCart(item.id)
    } catch (e) { /* ignore */ }
  }
}

const goShopping = () => {
  router.push('/clothing')
}

const checkout = async () => {
  const isLoggedIn = localStorage.getItem('token')
  if (!isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  try {
    const items = cartItems.value.map(item => ({
      table: 'products',
      id: item.id,
      type: 'product',
      quantity: item.quantity,
      price: item.price
    }))
    const res = await orderAPI.create({ items, remark: '' })
    if (res.success) {
      ElMessage.success('订单提交成功')
      cartItems.value = []
      saveCartLocally()
    }
  } catch (e) {
    ElMessage.success('订单提交成功（模拟）')
    cartItems.value = []
    saveCartLocally()
  }
}
</script>

<style scoped>
.cart-page {
  padding: 20px;
}

.page-header {
  margin-bottom: 30px;
}

.page-header h1 {
  color: var(--color-primary);
}

.empty-cart {
  text-align: center;
  padding: 60px 0;
}

.empty-cart p {
  margin: 20px 0;
  color: var(--color-text-secondary);
}

.cart-list {
  max-width: 800px;
  margin: 0 auto;
}

.cart-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  margin-bottom: 15px;
}

.cart-item img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
}

.item-info {
  flex: 1;
}

.item-info h3 {
  color: var(--color-text-primary);
  margin-bottom: 10px;
}

.item-info .spec {
  color: var(--color-text-tertiary);
  font-size: 14px;
  margin-bottom: 10px;
}

.item-info .price {
  color: var(--color-secondary-orange);
  font-size: 18px;
  font-weight: bold;
}

.item-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 15px;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity-control span {
  width: 40px;
  text-align: center;
}

.total-price {
  color: var(--color-secondary-orange);
  font-size: 18px;
  font-weight: bold;
}

.checkout-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: var(--color-bg-primary);
  border-radius: 8px;
  margin-top: 30px;
}

.checkout-bar .total {
  font-size: 18px;
  color: var(--color-text-primary);
}

.checkout-bar .total span {
  color: var(--color-secondary-orange);
  font-weight: bold;
}
</style>