import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/dashboard',
    component: () => import('../views/Dashboard.vue')
  },
  {
    path: '/users',
    component: () => import('../views/Users.vue')
  },
  {
    path: '/merchants',
    component: () => import('../views/Merchants.vue')
  },
  {
    path: '/products',
    component: () => import('../views/Products.vue')
  },
  {
    path: '/orders',
    component: () => import('../views/Orders.vue')
  },
  {
    path: '/posts',
    component: () => import('../views/Posts.vue')
  },
  {
    path: '/system',
    component: () => import('../views/System.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router