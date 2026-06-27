import request from './request'

// 用户认证API
export const authAPI = {
  register: (data) => request.post('/auth/register', data),
  login: (data) => request.post('/auth/login', data),
  getProfile: () => request.get('/auth/me')
}

// 商品API(衣模块)
export const productAPI = {
  getCategories: () => request.get('/products/categories'),
  getList: (params) => request.get('/products', { params }),
  getDetail: (id) => request.get(`/products/${id}`),
  addReview: (id, data) => request.post(`/products/${id}/reviews`, data)
}

// 餐厅API(食模块)
export const restaurantAPI = {
  getList: (params) => request.get('/restaurants/restaurants', { params }),
  getDetail: (id) => request.get(`/restaurants/restaurants/${id}`),
  book: (id, data) => request.post(`/restaurants/restaurants/${id}/book`, data),
  getFarmProducts: (params) => request.get('/restaurants/farm-products', { params })
}

// 民宿API(住模块)
export const hotelAPI = {
  getList: (params) => request.get('/hotels', { params }),
  getDetail: (id) => request.get(`/hotels/${id}`),
  getCalendar: (id, params) => request.get(`/hotels/${id}/calendar`, { params }),
  book: (id, data) => request.post(`/hotels/${id}/book`, data)
}

// 线路API(行模块)
export const travelAPI = {
  getRoutes: (params) => request.get('/travel/routes', { params }),
  getRouteDetail: (id) => request.get(`/travel/routes/${id}`),
  bookRoute: (id, data) => request.post(`/travel/routes/${id}/book`, data),
  getTickets: (params) => request.get('/travel/tickets', { params }),
  buyTicket: (id, data) => request.post(`/travel/tickets/${id}/buy`, data)
}

// 社区API
export const communityAPI = {
  getPosts: (params) => request.get('/community/posts', { params }),
  getPostDetail: (id) => request.get(`/community/posts/${id}`),
  createPost: (data) => request.post('/community/posts', data),
  likePost: (id) => request.post(`/community/posts/${id}/like`),
  comment: (id, data) => request.post(`/community/posts/${id}/comments`, data)
}

// 用户API
export const userAPI = {
  getProfile: () => request.get('/user/profile'),
  updateProfile: (data) => request.put('/user/profile', data),
  getAddresses: () => request.get('/user/addresses'),
  addAddress: (data) => request.post('/user/addresses', data),
  getOrders: (params) => request.get('/user/orders', { params }),
  getFavorites: (params) => request.get('/user/favorites', { params }),
  addFavorite: (data) => request.post('/user/favorites', data),
  payOrder: (id) => request.post(`/orders/${id}/pay`),
  cancelOrder: (id) => request.post(`/orders/${id}/cancel`)
}

// 订单API
export const orderAPI = {
  create: (data) => request.post('/orders/create', data),
  getDetail: (id) => request.get(`/orders/${id}`),
  pay: (id) => request.post(`/orders/${id}/pay`),
  cancel: (id) => request.post(`/orders/${id}/cancel`),
  getCart: () => request.get('/orders/cart'),
  addToCart: (data) => request.post('/orders/cart', data),
  updateCart: (id, data) => request.put(`/orders/cart/${id}`, data),
  deleteFromCart: (id) => request.delete(`/orders/cart/${id}`)
}