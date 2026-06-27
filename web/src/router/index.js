import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Clothing from '@/views/modules/Clothing.vue'
import ClothingDetail from '@/views/modules/ClothingDetail.vue'
import Food from '@/views/modules/Food.vue'
import RestaurantDetail from '@/views/modules/RestaurantDetail.vue'
import Hotel from '@/views/modules/Hotel.vue'
import HotelDetail from '@/views/modules/HotelDetail.vue'
import Travel from '@/views/modules/Travel.vue'
import TravelDetail from '@/views/modules/TravelDetail.vue'
import Community from '@/views/modules/Community.vue'
import PostDetail from '@/views/modules/PostDetail.vue'
import Login from '@/views/Login.vue'
import UserCenter from '@/views/UserCenter.vue'
import Orders from '@/views/Orders.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/clothing',
    name: 'Clothing',
    component: Clothing
  },
  {
    path: '/clothing/detail/:id',
    name: 'ClothingDetail',
    component: ClothingDetail
  },
  {
    path: '/food',
    name: 'Food',
    component: Food
  },
  {
    path: '/food/restaurant/:id',
    name: 'RestaurantDetail',
    component: RestaurantDetail
  },
  {
    path: '/hotel',
    name: 'Hotel',
    component: Hotel
  },
  {
    path: '/hotel/detail/:id',
    name: 'HotelDetail',
    component: HotelDetail
  },
  {
    path: '/travel',
    name: 'Travel',
    component: Travel
  },
  {
    path: '/travel/detail/:id',
    name: 'TravelDetail',
    component: TravelDetail
  },
  {
    path: '/community',
    name: 'Community',
    component: Community
  },
  {
    path: '/community/post/:id',
    name: 'PostDetail',
    component: PostDetail
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      hideNavbar: true,
      hideFooter: true
    }
  },
  {
    path: '/user',
    name: 'UserCenter',
    component: UserCenter
  },
  {
    path: '/user/orders',
    name: 'Orders',
    component: Orders
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/views/Cart.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router